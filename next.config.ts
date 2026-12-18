import type { NextConfig } from "next";
import createMDX from '@next/mdx';

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // The built-in slash redirect is a 308 that runs before these rules.
  // Turning it off lets the legacy paths 301 in one hop, with or without
  // a trailing slash. The last rule keeps every other slash URL canonical.
  skipTrailingSlashRedirect: true,
  pageExtensions: ['js', 'jsx', 'ts', 'tsx', 'md', 'mdx'],
  async redirects() {
    const legacy = [
      { source: '/2', destination: '/' },
      {
        source: '/washington-dc-4th-of-july-2025-best-fireworks-hotels-things-to-do',
        destination: '/articles',
      },
      {
        source: '/under-the-radar-urban-escapes-hidden-gems-for-couples',
        destination: '/category/couples-retreats',
      },
    ];

    return [
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'www.littlevacancy.com' }],
        destination: 'https://littlevacancy.com/:path*',
        statusCode: 301,
      },
      ...legacy.map((redirect) => ({ ...redirect, statusCode: 301 as const })),
      {
        source: '/:path+/',
        destination: '/:path+',
        statusCode: 301,
      },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        pathname: '/**',
      },
    ],
  },
};

const withMDX = createMDX({
  extension: /\.mdx?$/,
  options: {
    remarkPlugins: [],
    rehypePlugins: [],
  },
});

export default withMDX(nextConfig);
