import { Button } from "@/components/Button";
import { Phone } from "lucide-react";
import { BOOKING_URL } from "@/lib/links";

export function FooterBook() {
  return (
    <div className="flex flex-col gap-4">
      <h2 className="text-amber-text font-sans text-sm leading-[110%] font-normal tracking-normal">
        Book a Free Consultation with Our Expert
      </h2>

      <div className="flex flex-col gap-3 text-sm text-slate-300">
        Unlock scalable systems and lasting digital infrastructure, let&apos;s build your next chapter
        together.
      </div>

      <div className="mt-2 flex flex-col gap-3 pt-2">
        <Button href={BOOKING_URL} external>
          Book a Free Consultation Today
        </Button>

        <Button href="/contact#contact-form" variant="outline" icon={Phone}>
          Request a Call Back
        </Button>
      </div>
    </div>
  );
}
