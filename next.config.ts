import type { NextConfig } from "next";
import site from "./content/site.json";

const { main, lab } = site.domains;
const onHost = (value: string) => [{ type: "host" as const, value }];

const nextConfig: NextConfig = {
  // The lab page is served at its own subdomain. These rules only apply on the real domains, so
  // the page stays at /lab-yevanda while developing.
  async rewrites() {
    return {
      beforeFiles: [{ source: "/", has: onHost(lab), destination: "/lab-yevanda" }],
      afterFiles: [],
      fallback: [],
    };
  },
  async redirects() {
    return [
      ...[main, `www.${main}`].map((host) => ({
        source: "/lab-yevanda",
        has: onHost(host),
        destination: `https://${lab}`,
        permanent: false,
      })),
      { source: "/lab-yevanda", has: onHost(lab), destination: "/", permanent: false },
      { source: "/projects/:path*", has: onHost(lab), destination: `https://${main}/projects/:path*`, permanent: false },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "avatars.githubusercontent.com"
      },
    ],
  },
};

export default nextConfig;
