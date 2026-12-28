import type { NextConfig } from "next";

const config: NextConfig = {
  turbopack: { root: __dirname },
  // links to the old static pages keep working
  async redirects() {
    return ["/index.html", "/invite.html"].map((source) => ({ source, destination: "/", permanent: false }));
  },
};

export default config;
