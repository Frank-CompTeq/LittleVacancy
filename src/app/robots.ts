import { MetadataRoute } from 'next';
import { getSiteUrl } from '@/lib/config';

const baseUrl = getSiteUrl();

const publicCrawlRules = {
  allow: ['/', '/_next/static/'],
  disallow: ['/api/', '/admin/', '/_next/', '/studio/'],
};

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        ...publicCrawlRules,
      },
      // AI search retrieval bots may cite published getaway guides.
      {
        userAgent: 'OAI-SearchBot',
        ...publicCrawlRules,
      },
      {
        userAgent: 'PerplexityBot',
        ...publicCrawlRules,
      },
      {
        userAgent: 'Claude-SearchBot',
        ...publicCrawlRules,
      },
      // Training crawlers stay blocked.
      {
        userAgent: 'GPTBot',
        disallow: '/',
      },
      {
        userAgent: 'CCBot',
        disallow: '/',
      },
      {
        userAgent: 'Google-Extended',
        disallow: '/',
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
    host: baseUrl,
  };
}
