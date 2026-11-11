import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    return [
      // www → bare domain (the canonical host used by the original site).
      // Vercel's domain settings should also be set to redirect www; this is a safety net.
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.srinikamarketingagency.com" }],
        destination: "https://srinikamarketingagency.com/:path*",
        permanent: true,
      },
      // Broken links on the old site pointed to these non-existent URLs.
      { source: "/contact-us", destination: "/contact-srinika-marketing-agency", permanent: true },
      { source: "/portfolio", destination: "/digital-marketing-portfolio", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
};

export default nextConfig;
