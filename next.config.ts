import type { NextConfig } from "next";

// GitHub Pages 프로젝트 사이트(/저장소명) 배포 시 빌드 환경변수로 경로를 주입합니다.
// 예) NEXT_PUBLIC_BASE_PATH=/company-nextjs npm run build
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath,
  images: {
    unoptimized: true,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
