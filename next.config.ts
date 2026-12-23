import type { NextConfig } from "next";

// Static export: GitHub Pages serves plain files, so no server runtime.
const config: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default config;
