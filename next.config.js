/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'res.cloudinary.com',
        pathname: '/daekf2xyt/**',
      },
    ],
  },
};

module.exports = nextConfig;
