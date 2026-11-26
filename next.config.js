/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  compiler: {
    removeConsole: process.env.NODE_ENV === "production",
  },
  images: {
    domains: [],
    deviceSizes: [640, 750, 828, 1024, 1200, 1536, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256],
  },
  // Simplified config for Vercel compatibility
  async headers() {
    return [
      {
        source: "/:all",
        headers: [
          {
            key: "X-Frame-Options",
            value: "SAMEORIGIN",
          },
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "Referrer-Policy",
            value: "origin-when-cross-origin",
          },
        ],
      },
    ];
  },
  async redirects() {
    return [
      {
        source: "/ar",
        destination: "/",
        permanent: true,
      },
    ];
  },
};

module.exports = nextConfig;