/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'assets.myntassets.com',
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: 'placehold.co',
      },
    ],
  },
  async rewrites() {
    return [
      {
        source: '/docs',
        destination: 'http://127.0.0.1:8000/docs',
      },
      {
        source: '/openapi.json',
        destination: 'http://127.0.0.1:8000/openapi.json',
      },
      {
        source: '/result',
        destination: '/results',
      },
      {
        source: '/quiz',
        destination: '/',
      },
      {
        source: '/assessment',
        destination: '/',
      },
      {
        source: '/recommendations',
        destination: '/results',
      },
    ];
  },
};

export default nextConfig;
