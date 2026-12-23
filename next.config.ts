import type { NextConfig } from "next";

// Static export: GitHub Pages serves plain files, so no server runtime.
const config: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  // Keeps `next dev` from writing AGENTS.md. The second setting also turns off Next's upgrade reminders.
  agentRules: false,
  experimental: { agentUpgrade: false },
};

export default config;
