"use client";

import * as React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { DemoSiteCard } from "@/components/ui/DemoSiteCard";
import {
  ExternalLink,
  Layers,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  AlertTriangle,
  Target,
} from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import { BOOKING_URL } from "@/lib/links";
import { DEMO_SITES, type DemoSiteWithStatus } from "@/lib/demos";

const DEFAULT_DEMOS: DemoSiteWithStatus[] = DEMO_SITES.map((demo) => ({
  ...demo,
  hasScreenshot: false,
}));

const internalBuilds = [
  {
    id: "educom",
    label: "Internal build · Web Platform & Lead Flow",
    title: "Educom",
    subtitle: "Modular Student Inquiry & Operations Portal",
    tags: ["Next.js", "TypeScript", "Hono", "PostgreSQL", "Lead Routing"],
    problem:
      "Education teams often lose prospective student inquiries across disconnected web forms, spreadsheets, and manual chat follow-ups—causing slow response times and messy enrollment tracking.",
    architecture:
      "Built with Next.js App Router, TypeScript, and PostgreSQL using clean modular boundaries. Validated intake forms sync via REST APIs and webhooks with structured database records and instant follow-up notifications.",
    outcome:
      "A maintainable internal build showing how we structure Next.js + PostgreSQL codebases with inquiry tracking.",
    details: [
      { label: "Core stack", value: "Next.js + Postgres" },
      { label: "Type", value: "Internal build" },
      { label: "Walkthrough", value: "Text overview · live call on request" },
    ],
  },
  {
    id: "nepal-smb-automation",
    label: "Internal build · Automation Layer",
    title: "eSewa, Lead Form & SMS/Telegram Sync",
    subtitle: "REST API & Webhook Automation Build for Nepal SMBs",
    tags: [
      "REST APIs & Webhooks",
      "Facebook / Google Leads",
      "eSewa / Khalti / Fonepay",
      "Email, Telegram & Nepali SMS",
      "Google Sheets",
    ],
    problem:
      "Local businesses spend hours copying inquiry details from website or Facebook lead forms into Google Sheets, chasing eSewa/Khalti confirmations, and manually alerting staff.",
    architecture:
      "Webhook and scheduled sync pipelines validate incoming website or ad leads and eSewa/Khalti/Fonepay callbacks, log clean rows to Google Sheets or CRM, and dispatch instant alerts via Email, Telegram, Nepali SMS (Sparrow/Aakash), and Click-to-WhatsApp links.",
    outcome:
      "Cuts down dropped inquiries and manual copy-pasting with clear failure alerts, retry safety, and direct client ownership of connected accounts.",
    details: [
      { label: "Orchestration", value: "REST + Webhooks" },
      { label: "Local rails", value: "eSewa / SMS / Email" },
      { label: "Type", value: "Internal build" },
    ],
  },
];

interface WorkClientProps {
  demos?: readonly DemoSiteWithStatus[];
}

export default function WorkClient({ demos = DEFAULT_DEMOS }: WorkClientProps) {
  return (
    <div className="flex w-full flex-col">
      {/* Hero */}
      <section className="bg-bg-light border-border-base border-b py-24">
        <div className="container-custom">
          <div className="max-w-3xl">
            <Reveal variant="fade-up">
              <h1 className="font-heading text-foreground mb-6 text-4xl font-bold md:text-6xl">
                Demo Sites &amp; <span className="text-cta">Internal Builds</span>
              </h1>
            </Reveal>
            <Reveal variant="fade-up" delay={100}>
              <p className="text-text-secondary mb-8 text-xl leading-relaxed">
                Open any demo site in your browser. No sign-up needed. Below the four demo sites,
                you can also read plain text overviews of two internal builds.
              </p>
            </Reveal>
            <Reveal variant="fade-up" delay={200}>
              <div className="text-cta flex items-center gap-4 text-sm font-semibold tracking-widest uppercase">
                <ShieldCheck className="h-5 w-5 shrink-0" /> Demo Sites · 100% Client IP Ownership
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Live Demo Sites */}
      <section className="bg-bg-main border-border-base border-b py-20">
        <div className="container-custom">
          <div className="mb-10 max-w-2xl">
            <span className="text-amber-text font-sans text-sm font-semibold tracking-wider uppercase">
              Demo sites
            </span>
            <h2 className="font-heading text-foreground mt-2 text-3xl font-bold sm:text-4xl">
              Four Live Demo Sites
            </h2>
            <p className="text-text-secondary mt-3 text-base leading-relaxed">
              Each demo site is built for a fictional business and opens directly in a new tab.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {demos.map((demo) => (
              <DemoSiteCard key={demo.id} demo={demo} />
            ))}
          </div>
        </div>
      </section>

      {/* Internal Builds (Text-only) */}
      {internalBuilds.map((cs, csIdx) => {
        const baseDelay = csIdx * 100;
        return (
          <section
            key={cs.id}
            className={`py-20 ${csIdx % 2 === 1 ? "bg-bg-secondary/60 border-border-base border-t" : ""}`}
          >
            <div className="container-custom">
              <div className="mb-10 flex flex-col gap-2">
                <Reveal variant="fade-up" delay={baseDelay}>
                  <span className="text-cta text-xs font-bold tracking-widest uppercase">
                    {cs.label}
                  </span>
                </Reveal>
                <Reveal variant="fade-up" delay={baseDelay + 60}>
                  <h2 className="font-heading text-foreground text-3xl font-bold sm:text-4xl">
                    {cs.title}
                  </h2>
                </Reveal>
                <Reveal variant="fade-up" delay={baseDelay + 120}>
                  <p className="text-text-muted text-sm font-semibold tracking-widest uppercase">
                    {cs.subtitle}
                  </p>
                </Reveal>
              </div>

              <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
                {/* Left: summary text metadata (no stock image) */}
                <div className="flex flex-col gap-6 lg:col-span-5">
                  <div className="border-border-base bg-bg-alt rounded-2xl border p-6">
                    <p className="text-text-muted mb-3 text-xs font-bold tracking-widest uppercase">
                      Stack &amp; Components
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {cs.tags.map((tag) => (
                        <span
                          key={tag}
                          className="border-border-base bg-bg-main text-text-secondary rounded-full border px-3 py-1 text-xs font-semibold"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    {cs.details.map((m) => (
                      <div
                        key={m.label}
                        className="bg-bg-secondary border-border-base h-full rounded-2xl border p-4 text-center"
                      >
                        <p className="font-heading text-cta mb-1 text-sm leading-tight font-bold">
                          {m.value}
                        </p>
                        <p className="text-text-muted text-xs leading-tight">{m.label}</p>
                      </div>
                    ))}
                  </div>

                  <div className="border-border-base bg-bg-alt flex flex-col gap-3 rounded-2xl border p-5 sm:flex-row sm:items-center sm:justify-between">
                    <div className="text-xs">
                      <p className="text-foreground font-semibold">Walkthrough on a call</p>
                      <p className="text-text-muted mt-0.5">
                        Ask to walk through this internal build during a Free 20-Min Checkup.
                      </p>
                    </div>
                    <Button
                      href={BOOKING_URL}
                      external
                      size="sm"
                      variant="outline"
                      className="group flex shrink-0 items-center gap-2 whitespace-nowrap"
                    >
                      Book a Checkup
                      <ExternalLink className="h-3.5 w-3.5 transition-transform group-hover:scale-110" />
                    </Button>
                  </div>
                </div>

                {/* Right: problem -> architecture -> summary */}
                <div className="flex flex-col gap-8 lg:col-span-7">
                  <div className="flex flex-col gap-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-red-200 bg-red-50 dark:border-red-900/50 dark:bg-red-950/40">
                        <AlertTriangle className="h-4 w-4 text-red-600 dark:text-red-400" />
                      </div>
                      <h3 className="font-heading text-foreground font-bold">The Problem</h3>
                    </div>
                    <p className="text-text-secondary pl-11 text-sm leading-relaxed">
                      {cs.problem}
                    </p>
                  </div>

                  <div className="flex flex-col gap-3">
                    <div className="flex items-center gap-3">
                      <div className="bg-cta/10 border-cta/20 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border">
                        <Layers className="text-cta h-4 w-4" />
                      </div>
                      <h3 className="font-heading text-foreground font-bold">How We Built It</h3>
                    </div>
                    <p className="text-text-secondary pl-11 text-sm leading-relaxed">
                      {cs.architecture}
                    </p>
                  </div>

                  <div className="flex flex-col gap-3">
                    <div className="flex h-8 items-center gap-3">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-green-200 bg-green-50 dark:border-green-900/50 dark:bg-green-950/40">
                        <Target className="h-4 w-4 text-green-700 dark:text-green-400" />
                      </div>
                      <h3 className="font-heading text-foreground font-bold">What It Shows</h3>
                    </div>
                    <p className="text-text-secondary pl-11 text-sm leading-relaxed">
                      {cs.outcome}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>
        );
      })}

      {/* Standards Callout */}
      <section className="bg-bg-secondary border-border-base border-t py-24">
        <div className="container-custom">
          <div className="mb-12">
            <Reveal variant="fade-up">
              <h2 className="font-heading text-foreground mb-3 text-3xl font-bold">
                See Our Technical Standards &amp; Scope Estimator
              </h2>
            </Reveal>
            <Reveal variant="fade-up" delay={100}>
              <p className="text-text-secondary max-w-2xl text-lg leading-relaxed">
                Check published pricing in the estimator on{" "}
                <Link href="/services#scope-estimator" className="text-cta font-semibold hover:underline">
                  our services page
                </Link>
                , or{" "}
                <Link href="/request-proposal" className="text-cta font-semibold hover:underline">
                  request a proposal
                </Link>{" "}
                tailored to your tools.
              </p>
            </Reveal>
          </div>

          <Reveal variant="fade-up" delay={150}>
            <div className="border-border-base bg-bg-alt max-w-2xl rounded-3xl border p-10 text-center">
              <div className="bg-cta/10 mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full">
                <CheckCircle2 className="text-cta h-8 w-8" />
              </div>
              <h3 className="font-heading text-foreground mb-3 text-xl font-bold">
                Internal Builds &amp; Engineering Standards
              </h3>
              <p className="text-text-secondary mb-6 text-sm leading-relaxed">
                Inspect our TypeScript, Next.js, and PostgreSQL standards, or book a Free 20-Min
                Checkup to talk through your website or automation needs.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Button href="/about/technical-standards">View Technical Standards</Button>
                <Button href={BOOKING_URL} external variant="outline">
                  Book a Free 20-Min Checkup <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
