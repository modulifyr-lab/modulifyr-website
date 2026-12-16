import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  { key: "X-DNS-Prefetch-Control", value: "on" },
  {
    key: "Content-Security-Policy",
    value: [
      "default-src 'self'",

      // Scripts: self + GTM + Google Analytics + Vercel Analytics (dev/preview)
      "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://www.googletagmanager.com https://www.google-analytics.com https://va.vercel-scripts.com",

      // Styles: self + Google Fonts
      "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",

      // Fonts: self + Google Fonts
      "font-src 'self' https://fonts.gstatic.com",

      // Images: self + Unsplash + Google Maps + data URIs
      "img-src 'self' https://images.unsplash.com https://maps.gstatic.com https://maps.googleapis.com data: blob:",

      // Frames: Google Maps
      "frame-src https://maps.google.com https://www.google.com",

      // Connections: self + Analytics + GTM + Vercel Insights
      "connect-src 'self' https://www.google-analytics.com https://www.googletagmanager.com https://vitals.vercel-insights.com",

      "worker-src 'self' blob:",
    ].join("; "),
  },
];

const nextConfig: NextConfig = {
  output: "standalone",
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },

  async headers() {
    return [
      {
        source: "/(.*)",
        headers: securityHeaders,
      },
    ];
  },

  async redirects() {
    return [
      {
        source: "/pricing",
        destination: "/services",
        permanent: true,
      },
      {
        source: "/solutions",
        destination: "/services",
        permanent: true,
      },
      {
        source: "/contact-us",
        destination: "/contact",
        permanent: true,
      },
      {
        source: "/case-studies",
        destination: "/work",
        permanent: true,
      },
      {
        source: "/automation-layer",
        destination: "/services/automation-layer",
        permanent: true,
      },
      {
        source: "/technical-standards",
        destination: "/about/technical-standards",
        permanent: true,
      },
      {
        source: "/case-studies/planning-bord",
        destination: "/work",
        permanent: true,
      },
      {
        source: "/case-studies/planning-board",
        destination: "/work",
        permanent: true,
      },
      {
        source: "/work/planning-bord",
        destination: "/work",
        permanent: true,
      },
      {
        source: "/work/planning-board",
        destination: "/work",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
