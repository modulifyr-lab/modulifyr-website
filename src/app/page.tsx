import {
  HeroSection,
  WhyModulifyrSection,
  ServicesSection,
  ProcessSection,
  FeaturedCaseStudy,
  WhoBuildsThisSection,
  CtaSection,
} from "@/components/sections/LandingPage";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { buildHomeFaqSchemaOrg } from "@/lib/structured-data";

const homeFaqSchema = buildHomeFaqSchemaOrg();

export default function Home() {
  return (
    <div className="flex w-full flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(homeFaqSchema).replace(/</g, "\\u003c"),
        }}
      />

      {/* 1. Hero Section */}
      <HeroSection />

      {/* 2. Demo Sites */}
      <FeaturedCaseStudy />
      {/* 3. Interactive Services & Micro-Demos */}
      <ServicesSection />

      {/* 4. Why Modulifyr */}
      <WhyModulifyrSection />

      {/* 5. 5-Phase Engineering Process */}
      <ProcessSection />      {/* 6. Who builds this */}
      <WhoBuildsThisSection />

      {/* 7. FAQ Accordion */}
      <FaqAccordion />

      {/* 8. Final Conversion Banner */}
      <CtaSection />
    </div>
  );
}
