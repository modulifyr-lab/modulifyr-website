// src/app/api/revalidate/route.ts
// Called by n8n when a blog post is published, updated, OR deleted in Notion.
// Triggers Next.js ISR on-demand revalidation so changes go live immediately.

import { createHash, timingSafeEqual } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";

function secretsMatch(provided: string | null, expected: string | undefined): boolean {
  if (!provided || !expected) return false;
  const providedHash = createHash("sha256").update(provided).digest();
  const expectedHash = createHash("sha256").update(expected).digest();
  return timingSafeEqual(providedHash, expectedHash);
}

const SAFE_SLUG_RE = /^[a-zA-Z0-9_-]{1,120}$/;

export async function POST(req: NextRequest) {
  try {
    // ── Secret token check (constant-time) ────────────────────────────────
    const secret = req.headers.get("x-revalidate-secret");
    if (!secretsMatch(secret, process.env.REVALIDATION_SECRET)) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json().catch(() => ({}));
    const rawSlug = body?.slug;
    if (rawSlug !== undefined && rawSlug !== null) {
      if (typeof rawSlug !== "string" || !SAFE_SLUG_RE.test(rawSlug)) {
        return NextResponse.json({ error: "Invalid slug" }, { status: 400 });
      }
    }
    const slug = typeof rawSlug === "string" ? rawSlug : undefined;

    // ── Always revalidate the blog index ──────────────────────────────────
    // This handles both new posts appearing AND deleted posts disappearing.
    // The blog index now fetches live from Notion, so revalidating it will
    // re-fetch and the deleted post will simply not be in the Notion response.
    revalidatePath("/blog");
    revalidatePath("/feed.xml");
    revalidatePath("/", "layout");

    // ── If a slug is provided, revalidate that specific post page too ─────
    // For deletions: this clears the cached page so Next.js re-runs
    // getPostBySlug, which returns null for deleted posts → shows 404.
    // For updates/new posts: this ensures the content is fresh.
    if (slug) {
      revalidatePath(`/blog/${slug}`);
      console.log(`[revalidate] Revalidated /blog/${slug}`);
    }

    console.log(`[revalidate] Revalidated /blog and /feed.xml`);

    return NextResponse.json({
      revalidated: true,
      slug: slug ?? "all",
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error("[revalidate] Error:", error);
    return NextResponse.json({ error: "Revalidation failed" }, { status: 500 });
  }
}
