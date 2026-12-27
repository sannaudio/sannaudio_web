import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  agentRules: false,
  output: "standalone",
  async redirects() {
    return ["sannaaudio.se", "www.sannaaudio.se"].map((host) => ({
      source: "/:path*",
      has: [{ type: "host" as const, value: host.replaceAll(".", "\\.") }],
      destination: "https://sannaudio.se/:path*",
      permanent: true,
    }));
  },
};

export default nextConfig;
