import type { NextConfig } from "next";

const merchUrl = "https://www.moq1.com/doglegsolutions/normas-cafe";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "normascafe.com" },
      { protocol: "https", hostname: "www.normascafe.com" },
      { protocol: "https", hostname: "content.bespokelabs.co" },
    ],
  },
  async redirects() {
    return [
      // Legacy live URLs (404/403 on current site)
      { source: "/our-awards", destination: "/about", permanent: true },
      { source: "/news-releases", destination: "/about", permanent: true },
      { source: "/normas-newsstand", destination: "/about", permanent: true },
      { source: "/coverage", destination: "/about", permanent: true },
      { source: "/normas-cafe-cares", destination: "/contact", permanent: true },
      { source: "/community-partner-award", destination: "/contact", permanent: true },
      { source: "/store", destination: "/shop", permanent: true },
      { source: "/store/:path*", destination: "/shop", permanent: true },
      { source: "/rewards", destination: "/mailing-list", permanent: true },
      { source: "/press", destination: "/about", permanent: true },
      // Removed rebuild-only routes → nearest live equivalent
      { source: "/community", destination: "/contact", permanent: true },
      { source: "/community/:path*", destination: "/contact", permanent: true },
      { source: "/newsroom", destination: "/about", permanent: true },
      { source: "/events", destination: "/", permanent: true },
      { source: "/events/:path*", destination: "/", permanent: true },
      { source: "/faq", destination: "/", permanent: true },
      { source: "/locations/:slug", destination: "/locations", permanent: true },
    ];
  },
};

export default nextConfig;
