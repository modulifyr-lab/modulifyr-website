import { CalendarCheck, CheckCircle, Clock, DollarSign, MessageCircle, PlayCircle } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/Button";
import { BOOKING_URL, WHATSAPP_HREF } from "@/lib/links";

export function HeroSection() {
  return (
    <section className="bg-background text-on-background relative overflow-hidden py-12 transition-colors duration-300 md:py-20">
      <div className="container-custom grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="flex min-w-0 flex-col items-start space-y-6 text-left lg:col-span-6">
          {/* Regional & Domain Kicker */}
          <p className="text-primary text-xs font-semibold tracking-widest uppercase sm:text-sm">
            Birtamode, Jhapa · Nepal &amp; Global Business Partner
          </p>

          {/* Single Balanced Display Heading */}
          <h1 className="font-heading text-on-background text-4xl leading-[1.08] font-bold tracking-tight [text-wrap:balance] sm:text-5xl lg:text-[50px]">
            Websites, Lead Systems &amp; Custom Software for{" "}
            <span className="text-cta">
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
          <div className="flex w-full flex-col gap-3 pt-2 sm:flex-row sm:flex-wrap sm:items-center">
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
          <div className="border-border-base text-on-surface-variant flex w-full flex-col gap-2 border-t sm:flex-row sm:flex-wrap sm:gap-x-5 pt-6 text-xs font-medium sm:text-sm">
            <span className="flex items-center gap-1.5">
              <DollarSign className="text-cta h-4 w-4 shrink-0" />
              Transparent NPR &amp; USD pricing
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="text-cta h-4 w-4 shrink-0" />
              3–7 day website launches
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle className="text-cta h-4 w-4 shrink-0" />
              100% code &amp; domain ownership
            </span>
          </div>
        </div>

        <figure className="min-w-0 lg:col-span-6">
          <a
            href="https://hotel-demo.modulifyr.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="border-border-base block overflow-hidden rounded-2xl border shadow-xl"
          >
            <Image
              src="/demos/hotel.webp"
              alt="Lantern House, a demo hotel website built by Modulifyr"
              width={1200}
              height={750}
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="h-auto w-full"
            />
          </a>
          <figcaption className="text-on-surface-variant mt-3 text-sm">
            Lantern House · demo site for a fictional hotel. Click to open it.
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
