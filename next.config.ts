import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    /**
     * Explicitly set the project root so Next.js doesn't try to infer it
     * from other lockfiles higher up the directory tree.
     */
    root: __dirname,
  },
};

export default nextConfig;
