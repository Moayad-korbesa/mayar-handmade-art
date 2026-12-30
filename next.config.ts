import type { NextConfig } from "next";
// Static export: plain HTML files, no server needed
const nextConfig: NextConfig = { output: "export", trailingSlash: true };
export default nextConfig;
