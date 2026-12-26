import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const OTHER_TEAM_MEMBERS = [
  { fullName: "Deepika Chauhan", title: "Business Development Representative" },
  { fullName: "Lipi Adhikari", title: "Software Developer" },
  { fullName: "Shrija Bajracharya", title: "Software Developer" },
  { fullName: "Sulochana Pokhrel", title: "Software Developer" },
] as const;

export function WhoBuildsThisSection() {
  return (
    <section className="bg-bg-alt/60 border-border-base border-y py-20 transition-colors duration-300 md:py-24">
      <div className="container-custom">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* LEFT: Founder, intro, team */}
          <div className="space-y-6 lg:col-span-6">
            <div>
              <span className="text-amber-text font-sans text-sm font-semibold tracking-wider uppercase">
                Bootstrapped · Birtamode, Nepal
              </span>
              <h2 className="text-on-background mt-2 text-3xl leading-[1.12] font-bold sm:text-4xl">
                Who builds this
              </h2>
            </div>

            <div className="flex items-center gap-4">
              <div className="border-border-base relative h-20 w-20 shrink-0 overflow-hidden rounded-full border">
                <Image
                  src="/rijan-mainali.jpg"
                  alt="Rijan Mainali, Founder of Modulifyr"
                  fill
                  sizes="80px"
                  className="object-cover object-[50%_25%]"
                />
              </div>
              <div>
                <h3 className="text-on-background text-xl font-bold">Rijan Mainali</h3>
                <p className="text-cta text-sm font-semibold">Founder · Engineering</p>
              </div>
            </div>

            <p className="text-on-surface-variant max-w-xl text-base leading-relaxed">
              Modulifyr is bootstrapped with no outside investment, based in Gauri Tole,
              Birtamode-1, Jhapa, Nepal. We build modular web apps, fast sites, and reliable
              automations with direct engineering and no account-manager layers.
            </p>

            <div className="border-border-base space-y-3 border-t pt-5">
              <p className="text-on-surface-variant text-xs font-semibold tracking-wider uppercase">
                Team
              </p>
              <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {OTHER_TEAM_MEMBERS.map((member) => (
                  <li
                    key={member.fullName}
                    className="border-border-base bg-surface rounded-xl border px-4 py-3"
                  >
                    <p className="text-on-background text-sm font-bold">{member.fullName}</p>
                    <p className="text-on-surface-variant text-xs">{member.title}</p>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <Link
                href="/about"
                className="text-cta inline-flex items-center gap-2 text-sm font-semibold underline-offset-4 hover:underline"
              >
                Read more about Modulifyr
                <ArrowRight className="h-4 w-4 shrink-0" />
              </Link>
            </div>
          </div>

          {/* RIGHT: Certificate of Participation */}
          <figure className="border-border-base bg-surface overflow-hidden rounded-2xl border p-3 shadow-sm lg:col-span-6">
            <Image
              src="/recognition/startup-idea-fest-2026-certificate.webp"
              alt="Certificate of Participation awarded to Modulifyr Enterprise Pvt. Ltd. (Koshi) as a Provincial Startup at Startup and Idea Fest 2026, Kathmandu, 19 and 20 November 2026"
              width={1264}
              height={887}
              sizes="(min-width: 1024px) 560px, 100vw"
              className="h-auto w-full rounded-lg"
            />
            <figcaption className="text-on-surface-variant px-2 pt-3 pb-1 text-xs leading-relaxed">
              Certificate of Participation — Provincial Startup at Startup &amp; Idea Fest 2026
              (part of the ICT Award programme, Anupam Foodland, Kathmandu, 19 and 20 November
              2026). The event is organised by its own partners and is not an endorsement of
              Modulifyr.
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
