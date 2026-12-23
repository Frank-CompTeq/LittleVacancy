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
      {
        source: '/hawaii-a-family-paradise',
        destination: '/for/family',
      },
      {
        source: '/2025/03/hawaii-a-family-paradise',
        destination: '/for/family',
      },
      {
        source: '/epic-universe-summer-2025-the-ultimate-guide-to-universal-orlandos-newest-park',
        destination: '/articles',
      },
      {
        source: '/2025/06/epic-universe-summer-2025-the-ultimate-guide-to-universal-orlandos-newest-park',
        destination: '/articles',
      },
      {
        source: '/top-5-weekend-getaways-for-couples-this-spring',
        destination: '/for/couples',
      },
      {
        source: '/conquer-travel-with-kids-plane-car-train-adventures-in-the-usa-europe',
        destination: '/for/family',
      },
      {
        source: '/spring-vacation-in-texas-the-ultimate-guide-for-families-couples',
        destination: '/region/southwest',
      },
      {
        source: '/escape-to-paradise-a-romantic-valentines-weekend-in-florida',
        destination: '/destination/st-augustine-fl',
      },
      { source: '/category/family-vacation', destination: '/category/family-escapes' },
      { source: '/category/couple-vacation', destination: '/category/couples-retreats' },
      { source: '/category/vacation', destination: '/categories' },
      { source: '/category/travel', destination: '/categories' },
      { source: '/category/uncategorized', destination: '/articles' },
      { source: '/author/9iqdigitalgmail-com', destination: '/about' },
      { source: '/author/9iqdigital', destination: '/about' },
      { source: '/author/admin', destination: '/about' },
      { source: '/feed', destination: '/feed.xml' },
      { source: '/comments/feed', destination: '/feed.xml' },
      { source: '/wp-sitemap.xml', destination: '/sitemap.xml' },
      { source: '/sitemap_index.xml', destination: '/sitemap.xml' },
      { source: '/post-sitemap.xml', destination: '/sitemap.xml' },
      { source: '/wp-sitemap-posts-post-1.xml', destination: '/sitemap.xml' },
      { source: '/wp-sitemap-posts-page-1.xml', destination: '/sitemap.xml' },
      { source: '/wp-sitemap-taxonomies-category-1.xml', destination: '/sitemap.xml' },
      { source: '/wp-sitemap-users-1.xml', destination: '/sitemap.xml' },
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
        source: '/:slug/feed',
        destination: '/feed.xml',
        statusCode: 301,
      },
      {
        source: '/category/:slug/feed',
        destination: '/feed.xml',
        statusCode: 301,
      },
      {
        source: '/:year(\\d{4})/:month(\\d{2})/:slug',
        destination: '/:slug',
        statusCode: 301,
      },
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
