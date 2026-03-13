import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Remove standalone para Vercel (eles gerenciam automaticamente)
  typescript: {
    ignoreBuildErrors: true,
  },
  reactStrictMode: false,
};

export default nextConfig;
