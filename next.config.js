/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "rumah-yatim.org",
      },
      {
        protocol: "https",
        hostname: "kitabisa.com",
      },
    ],
  },
};

module.exports = nextConfig;
