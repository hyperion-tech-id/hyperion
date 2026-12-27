import fs from "node:fs";
import path from "node:path";
import type { NextConfig } from "next";

const monorepoRoot = path.resolve(import.meta.dirname, "../..");
const isInMonorepo = fs.existsSync(path.join(monorepoRoot, "pnpm-workspace.yaml"));

const nextConfig: NextConfig = {
  reactStrictMode: true,
  ...(isInMonorepo ? { turbopack: { root: monorepoRoot } } : {}),
};

export default nextConfig;
