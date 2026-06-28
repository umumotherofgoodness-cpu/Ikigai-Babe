import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/Ikigai-Babe",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
