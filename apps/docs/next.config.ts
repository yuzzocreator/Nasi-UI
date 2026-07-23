import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  transpilePackages: ["geist"],
  pageExtensions: ["ts", "tsx"],
};

export default nextConfig;
