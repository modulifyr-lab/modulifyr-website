export interface DemoSite {
  id: string;
  name: string;
  type: string;
  url: string;
  screenshotPath: string;
  screenshotAlt: string;
  description: string;
}

export interface DemoSiteWithStatus extends DemoSite {
  hasScreenshot: boolean;
}

export const DEMO_SITES: readonly DemoSite[] = [
  {
    id: "atelier-noir",
    name: "Atelier Noir",
    type: "Boutique shop",
    url: "https://boutique-demo.modulifyr.com/",
    screenshotPath: "/demos/boutique.webp",
    screenshotAlt: "Screenshot of the Atelier Noir boutique shop demo website",
    description: "Storefront layout and product browsing flow for a boutique shop.",
  },
  {
    id: "meridian-health-clinic",
    name: "Meridian Health Clinic",
    type: "Clinic",
    url: "https://health-demo.modulifyr.com/",
    screenshotPath: "/demos/clinic.webp",
    screenshotAlt: "Screenshot of the Meridian Health Clinic demo website",
    description: "Service pages and patient inquiry flow for a local clinic.",
  },
  {
    id: "lantern-house",
    name: "Lantern House",
    type: "Hotel",
    url: "https://hotel-demo.modulifyr.com/",
    screenshotPath: "/demos/hotel.webp",
    screenshotAlt: "Screenshot of the Lantern House hotel demo website",
    description: "Rooms showcase and booking inquiry layout for a hotel.",
  },
  {
    id: "everest-academy",
    name: "Everest Academy",
    type: "School",
    url: "https://edu-demo.modulifyr.com/",
    screenshotPath: "/demos/school.webp",
    screenshotAlt: "Screenshot of the Everest Academy school demo website",
    description: "Programs overview and admissions inquiry flow for a school.",
  },
];
