import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getDemosWithScreenshots } from "@/lib/demos-server";
import { DemoSiteCard } from "@/components/ui/DemoSiteCard";

export function FeaturedCaseStudy() {
  // The hotel demo is already shown in the hero.
  const demos = getDemosWithScreenshots().filter((demo) => demo.id !== "lantern-house");

  return (
    <section className="bg-background text-on-background relative overflow-hidden py-14 transition-colors duration-300 md:py-16">
      <div className="container-custom">
        <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="text-amber-text font-sans text-sm font-semibold tracking-wider uppercase">
              Demo sites
            </span>
            <h2 className="text-on-background mt-2 text-3xl leading-[1.12] font-bold sm:text-4xl">
              Explore live demo sites in your browser
            </h2>
            <p className="text-on-surface-variant mt-3 text-base leading-relaxed">
              Demo sites built for fictional businesses. Open any one to inspect layouts and
              inquiry flows with no sign-up needed.
            </p>
          </div>

          <Link
            href="/work"
            className="bg-cta text-on-cta group inline-flex h-12 shrink-0 items-center justify-center gap-2 self-start rounded-full px-7 text-sm font-semibold whitespace-nowrap transition-opacity hover:opacity-90 md:self-auto"
          >
            See all demos
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {demos.map((demo) => (
            <DemoSiteCard key={demo.id} demo={demo} />
          ))}
        </div>
      </div>
    </section>
  );
}
