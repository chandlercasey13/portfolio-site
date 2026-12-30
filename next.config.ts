import type { NextConfig } from "next";

// A static site: `npm run build` writes ./out, which Cloudflare Pages serves.
const nextConfig: NextConfig = {
  output: "export",
};

export default nextConfig;
