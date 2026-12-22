import type { NextConfig } from "next";

// This portfolio has moved. Every path redirects to the current site.
const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/:path*",
        destination: "https://hilaytrivedi.github.io/",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
