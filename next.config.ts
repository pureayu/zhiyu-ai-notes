import type { NextConfig } from "next";

const pagesBasePath = "/zhiyu-ai-notes";
const isPagesBuild = process.env.PAGES_BUILD === "true";

const nextConfig: NextConfig = isPagesBuild
  ? {
      output: "export",
      trailingSlash: true,
      env: {
        NEXT_PUBLIC_BASE_PATH: pagesBasePath,
      },
    }
  : {
      env: {
        NEXT_PUBLIC_BASE_PATH: "",
      },
    };

export default nextConfig;
