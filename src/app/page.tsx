import {
  HeroSection,
  LogoMarquee,
  WhyModulifyrSection,
  ServicesSection,
  ProcessSection,
  IntegrationsShowcase,
  FeaturedCaseStudy,
  BlogAndCaseStudiesSection,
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

      {/* 2. Continuous Capability Strip */}
      <LogoMarquee />

      {/* 3. Why Modulifyr */}
      <WhyModulifyrSection />

      {/* 4. Interactive Services & Micro-Demos */}
      <ServicesSection />

      {/* 5. 5-Phase Engineering Process */}
      <ProcessSection />

      {/* 6. Nepal & Global Integrations */}
      <IntegrationsShowcase />

      {/* 7. Demo Sites */}
      <FeaturedCaseStudy />

      {/* 8. Insights, Standards & Guides */}
      <BlogAndCaseStudiesSection />

      {/* 9. Who builds this */}
      <WhoBuildsThisSection />

      {/* 10. FAQ Accordion */}
      <FaqAccordion />

      {/* 11. Final Conversion Banner */}
      <CtaSection />
    </div>
  );
}
