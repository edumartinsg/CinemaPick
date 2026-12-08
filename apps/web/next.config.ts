import type { NextConfig } from "next";

const config: NextConfig = {
  // The workspace packages ship TypeScript source, so Next must compile them as part of this app.
  transpilePackages: ["@cinemapick/shared", "@cinemapick/core"],
  reactStrictMode: true,
};

export default config;
