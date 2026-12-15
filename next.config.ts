import type { NextConfig } from "next";
const config: NextConfig = {
  poweredByHeader: false,
  agentRules: false,
  output: "export",
  trailingSlash: true,
  ...(process.env.NODE_ENV === "development" && process.env.NEXT_DEV_DIST_DIR
    ? { distDir: process.env.NEXT_DEV_DIST_DIR }
    : {}),
  ...(process.env.GITHUB_ACTIONS === "true"
    ? { basePath: "/repaso-bilingue" }
    : {}),
  env: {
    NEXT_PUBLIC_BASE_PATH:
      process.env.GITHUB_ACTIONS === "true" ? "/repaso-bilingue" : "",
  },
};
export default config;
