import Image from "next/image";
import { ExternalLink } from "lucide-react";
import type { DemoSiteWithStatus } from "@/lib/demos";

interface DemoSiteCardProps {
  demo: DemoSiteWithStatus;
}

export function DemoSiteCard({ demo }: DemoSiteCardProps) {
  return (
    <a
      href={demo.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group border-border-base bg-surface hover:border-cta/60 focus-visible:ring-cta flex h-full flex-col overflow-hidden rounded-2xl border shadow-sm transition-colors duration-200 focus-visible:ring-2 focus-visible:outline-none"
    >
      {!demo.hasScreenshot && (
        <div
          aria-hidden="true"
          className="border-border-base bg-bg-alt text-on-background flex aspect-[16/10] w-full items-center justify-center border-b px-6 text-center text-2xl font-bold"
        >
          {demo.name}
        </div>
      )}

      {demo.hasScreenshot && (
        <div className="border-border-base relative aspect-[16/10] w-full overflow-hidden border-b">
          <Image
            src={demo.screenshotPath}
            alt={demo.screenshotAlt}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
          />
        </div>
      )}

      <div className="flex flex-1 flex-col justify-between gap-4 p-6">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-cta text-xs font-semibold tracking-wider uppercase">
              {demo.type}
            </span>
            <span className="border-border-base bg-bg-alt text-on-surface-variant rounded-full border px-2.5 py-0.5 text-[11px] font-medium">
              Demo site · fictional business
            </span>
          </div>

          <h3 className="text-on-background group-hover:text-cta text-xl font-bold transition-colors">
            {demo.name}
          </h3>

          <p className="text-on-surface-variant text-sm leading-relaxed">{demo.description}</p>
        </div>

        <div className="border-border-base text-cta flex items-center justify-between border-t pt-4 text-sm font-semibold">
          <span>Open demo site</span>
          <ExternalLink
            className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </div>
      </div>
    </a>
  );
}
