import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  images: {
    unoptimized: true,
  },
  basePath: "/My-Portofolio", // Sesuaikan dengan nama repository Anda
};

export default nextConfig;
