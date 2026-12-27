import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { BOOKING_URL, WHATSAPP_HREF } from "@/lib/links";

export function CtaSection() {
  return (
    <section className="bg-bg-main py-12 transition-colors duration-300 sm:py-16 lg:py-20">
      <div className="container-custom">
        <div className="bg-bg-alt relative overflow-hidden rounded-[2rem] px-6 py-16 sm:px-10 sm:py-20 lg:rounded-[2.5rem] lg:py-24">
          {/* Glow: top right (neutral) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-white/15 blur-3xl sm:h-96 sm:w-96"
          />
          {/* Glow: bottom left (teal) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-[#4BA3C3]/25 blur-3xl sm:h-80 sm:w-80"
          />

          <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center text-center">
            <h2 className="text-foreground text-4xl leading-tight font-semibold tracking-tight sm:text-5xl lg:text-5xl">
              Tell us what is slowing you down.
            </h2>
            <p className="text-body1 text-foreground mt-4 sm:mt-5 sm:text-lg">
              A free 20-minute call. No commitment.
            </p>

            <div className="mt-8 flex w-full flex-col items-center justify-center gap-4 sm:mt-10 sm:w-auto sm:flex-row">
              <Button
                href={BOOKING_URL}
                external
                className="bg-cta text-on-cta inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full px-8 py-3.5 text-base font-semibold transition-opacity duration-150 ease-in hover:opacity-90 sm:w-auto"
              >
                Book a Free 20-Min Checkup
                <ArrowRight className="h-4 w-4 shrink-0" />
              </Button>
              <Button
                href={WHATSAPP_HREF}
                external
                className="border-cta text-cta hover:bg-cta/10 inline-flex w-full cursor-pointer items-center justify-center rounded-full border bg-transparent px-10 py-3.5 text-base font-semibold transition-colors duration-150 ease-in sm:w-auto"
              >
                Message on WhatsApp
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
