import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      new URL("https://sefvkrqfeekcjwegahxp.supabase.co/**"),
      new URL("https://cfnvlyxgmqziaiwrtrhi.supabase.co/**"),
    ],
  },
};

export default nextConfig;
