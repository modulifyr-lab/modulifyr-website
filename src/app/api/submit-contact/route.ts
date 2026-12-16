// src/app/api/submit-contact/route.ts
import { NextRequest, NextResponse } from "next/server";
import { isRateLimited, getClientIp } from "@/lib/ratelimit";
import logger from "@/lib/logger";
import { forwardToWebhook } from "@/lib/webhook";

export const maxDuration = 30;

export async function POST(req: NextRequest) {
  const ip = getClientIp(req);

  try {
    // ── Rate limit: 5 requests per minute per IP ──────────────────────────
    if (await isRateLimited(ip, 5, 60_000)) {
      logger.warn("Contact form rate limited", { ip });
      return NextResponse.json(
        { error: "Too many requests. Please wait before trying again." },
        { status: 429 }
      );
    }

    const body = await req.json().catch(() => null);
    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
    }

    // ── Honeypot: bots fill this field, humans don't ──────────────────────
    if (typeof body.website === "string" && body.website.trim() !== "") {
      logger.info("Contact form honeypot triggered", { ip });
      return NextResponse.json({ success: true }, { status: 200 });
    }

    // ── Required field validation ─────────────────────────────────────────
    const required = ["name", "email", "subject", "message"] as const;
    for (const field of required) {
      const value = body[field];
      if (typeof value !== "string" || value.trim() === "") {
        return NextResponse.json({ error: `Missing required field: ${field}` }, { status: 400 });
      }
    }

    // ── Email format validation ───────────────────────────────────────────
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(body.email)) {
      return NextResponse.json({ error: "Invalid email address" }, { status: 400 });
    }

    // ── Max length validation (prevent payload abuse) ─────────────────────
    if (body.name.length > 200)
      return NextResponse.json({ error: "Name is too long" }, { status: 400 });
    if (body.subject.length > 300)
      return NextResponse.json({ error: "Subject is too long" }, { status: 400 });
    if (body.message.length > 5000)
      return NextResponse.json(
        { error: "Message is too long (max 5000 characters)" },
        { status: 400 }
      );

    const payload = {
      name: body.name.trim(),
      email: body.email.trim().toLowerCase(),
      subject: body.subject.trim(),
      message: body.message.trim(),
    };

    const result = await forwardToWebhook("CONTACT", payload, { ip });
    if (!result.ok) {
      return NextResponse.json({ error: result.error }, { status: result.status });
    }

    logger.info("Contact form submitted successfully", { email: payload.email, ip });
    return NextResponse.json({ success: true, message: "Message received" }, { status: 200 });
  } catch (error) {
    logger.error("Contact API unhandled error", { error: String(error), ip });
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
