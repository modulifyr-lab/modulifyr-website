import { CalendarCheck, CheckCircle, Clock, DollarSign, MessageCircle, PlayCircle } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/Button";
import { BOOKING_URL, WHATSAPP_HREF } from "@/lib/links";

const PERSPECTIVE_GRID_SRC = "/Perspective-Grid.png";

export function HeroSection() {
  return (
    <section className="bg-background text-on-background relative isolate overflow-hidden py-16 transition-colors duration-300 md:py-24 lg:py-28">
      {/* Perspective Grid Backdrop */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-full overflow-hidden">
        <div
          className="absolute inset-x-0 bottom-0 h-full"
          style={{
            maskImage: `
              radial-gradient(
                ellipse 70% 90% at 50% 100%,
                black 0%,
                black 45%,
                transparent 80%
              )
            `,
            WebkitMaskImage: `
              radial-gradient(
                ellipse 70% 90% at 50% 100%,
                black 0%,
                black 45%,
                transparent 80%
              )
            `,
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={PERSPECTIVE_GRID_SRC}
            alt=""
            className="h-full w-full object-cover opacity-25 dark:opacity-15"
          />
        </div>
      </div>

      {/* Centered Hero Content */}
      <div className="container-custom relative z-10">
        <div className="mx-auto flex max-w-4xl flex-col items-center space-y-6 text-center">
          {/* Regional & Domain Kicker */}
          <p className="text-primary text-xs font-semibold tracking-widest uppercase sm:text-sm">
            Birtamode, Jhapa · Nepal &amp; Global Business Partner
          </p>

          {/* Single Balanced Display Heading */}
          <h1 className="font-heading text-on-background text-4xl leading-[1.08] font-bold tracking-tight [text-wrap:balance] sm:text-5xl lg:text-[58px]">
            Websites, Lead Systems &amp; Custom Software for{" "}
            <span className="bg-[radial-gradient(50%_0%_at_0%_50%,var(--color-cta-container)_25.48%,var(--color-cta)_100%)] bg-clip-text text-transparent">
              Growing Businesses
            </span>
            .
          </h1>

          {/* Description */}
          <p className="text-on-surface-variant max-w-2xl text-base leading-relaxed sm:text-lg">
            Based in Birtamode, Nepal — serving businesses across Nepal and clients in the US, UK,
            Europe, Australia, and Canada. Fast delivery, clear pricing, and you own 100% of your
            code.
          </p>

          {/* Primary & Secondary Actions */}
          <div className="flex w-full flex-col items-center justify-center gap-3 pt-2 sm:w-auto sm:flex-row sm:flex-wrap sm:gap-4">
            <Button
              href={BOOKING_URL}
              external
              className="w-full max-w-none! shrink-0 px-7 whitespace-nowrap sm:w-auto!"
            >
              Book a Free 20-Min Checkup
              <CalendarCheck className="h-4 w-4 shrink-0" />
            </Button>

            <Button
              href={WHATSAPP_HREF}
              external
              variant="outline"
              className="w-full max-w-none! shrink-0 px-7 whitespace-nowrap sm:w-auto!"
            >
              <MessageCircle className="h-4 w-4 shrink-0" />
              Message on WhatsApp
            </Button>

            <Link
              href="/work"
              className="text-cta inline-flex h-12 shrink-0 items-center justify-center gap-2 px-3 text-sm font-semibold whitespace-nowrap underline-offset-4 transition-colors duration-150 hover:underline"
            >
              <PlayCircle className="h-4 w-4 shrink-0" />
              See Demo Sites
            </Link>
          </div>

          {/* Clean Unboxed Trust Metadata */}
          <div className="border-border-base text-on-surface-variant flex w-full flex-wrap items-center justify-center gap-x-5 gap-y-2 border-t pt-6 text-xs font-medium sm:text-sm">
            <span className="flex items-center gap-1.5">
              <DollarSign className="text-cta h-4 w-4 shrink-0" />
              Transparent NPR &amp; USD pricing
            </span>
            <span aria-hidden="true">·</span>
            <span className="flex items-center gap-1.5">
              <Clock className="text-cta h-4 w-4 shrink-0" />
              3–7 day website launches
            </span>
            <span aria-hidden="true">·</span>
            <span className="flex items-center gap-1.5">
              <CheckCircle className="text-cta h-4 w-4 shrink-0" />
              100% code &amp; domain ownership
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
