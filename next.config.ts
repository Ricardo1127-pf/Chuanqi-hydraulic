import type { NextConfig } from "next";
import { SITE_URL } from "./src/lib/seo";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // Exact apex host only: previews/local development remain usable.
      { source: "/", has: [{ type: "host", value: "chuanqipower\\.com" }], destination: `${SITE_URL}/en`, permanent: true },
      { source: "/:path*", has: [{ type: "host", value: "chuanqipower\\.com" }], destination: `${SITE_URL}/:path*`, permanent: true },
      // Same response for people and crawlers, independent of Accept-Language.
      { source: "/", destination: "/en", permanent: true },
      { source: "/contact-us", destination: "/en/contact", permanent: true },
      // Preserve previously reachable unprefixed routes without rewriting unknown URLs.
      { source: "/products/:path*", destination: "/en/products/:path*", permanent: true },
      { source: "/about", destination: "/en/about", permanent: true },
      { source: "/contact", destination: "/en/contact", permanent: true },
    ];
  },
};

export default nextConfig;
