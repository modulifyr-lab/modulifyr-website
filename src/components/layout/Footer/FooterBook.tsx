import { Button } from "@/components/Button";
import { Phone } from "lucide-react";
import { BOOKING_URL } from "@/lib/links";

export function FooterBook() {
  return (
    <div className="flex flex-col gap-4">
      <h2 className="text-amber-text font-sans text-sm leading-[110%] font-normal tracking-normal">
        Talk to us
      </h2>

      <div className="flex flex-col gap-3 text-sm text-slate-700 dark:text-slate-300">
        A free 20-minute call about your website or your follow-ups. No commitment.
      </div>

      <div className="mt-2 flex flex-col gap-3 pt-2">
        <Button href={BOOKING_URL} external className="text-on-cta!">
          Book a Free 20-Min Checkup
        </Button>

        <Button href="/contact#contact-form" variant="outline" icon={Phone}>
          Request a Call Back
        </Button>
      </div>
    </div>
  );
}
