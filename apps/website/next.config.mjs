import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  transpilePackages: ["geist", "@nasiui/ui", "@nasiui/themes", "@nasiui/templates", "@nasiui/ai"],
  outputFileTracingRoot: path.join(__dirname, "../.."),
};

export default nextConfig;
