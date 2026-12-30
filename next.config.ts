import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  basePath: '/temple',
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
      {
        source: '/',
        destination: '/temple',
        basePath: false,
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
