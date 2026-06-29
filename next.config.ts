import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  serverExternalPackages: ["better-sqlite3"],
  images: {
    localPatterns: [{ pathname: "/covers/**" }],
  },
};

export default nextConfig;
