import { getAllArticles } from '@/lib/content';
import { getSiteUrl, siteConfig } from '@/lib/config';

function pageUrl(path: string): string {
  const baseUrl = getSiteUrl();
  return path === '/' ? baseUrl : `${baseUrl}${path}`;
}

function oneSentence(text: string): string {
  const trimmed = text.trim().replace(/\s+/g, ' ');
  const protectedText = trimmed
    .replace(/\b(St|Mt|Mr|Mrs|Ms|Dr|Jr|Sr|vs|etc)\./gi, '$1<DOT>')
    .replace(/\b([A-Z])\./g, '$1<DOT>');
  const match = protectedText.match(/^(.+?[.!?])(?:\s|$)/);
  return (match ? match[1] : protectedText).replace(/<DOT>/g, '.');
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function rfc822Date(value: string): string {
  const date = new Date(`${value}T00:00:00Z`);
  return Number.isNaN(date.getTime()) ? new Date(value).toUTCString() : date.toUTCString();
}

const SITE_HUBS = [
  { title: 'Home', path: '/', summary: 'Weekend getaway guides for families and couples across North America.' },
  { title: 'All guides', path: '/articles', summary: 'Every published LittleVacancy guide, newest first.' },
  { title: 'Destinations', path: '/destinations', summary: 'Places currently covered by LittleVacancy guides.' },
  { title: 'Categories', path: '/categories', summary: 'Guides grouped by trip type, including family escapes and couples retreats.' },
  { title: 'From your city', path: '/from', summary: 'Short trips organized by departure city.' },
  { title: 'Family getaways', path: '/for/family', summary: 'Guides written for trips with kids.' },
  { title: 'Couples getaways', path: '/for/couples', summary: 'Guides written for two people.' },
  { title: 'About', path: '/about', summary: 'Who writes LittleVacancy and how the guides are put together.' },
] as const;

export function buildLlmsTxt(): string {
  const articles = getAllArticles();
  const guideLines = articles.map((article) => {
    const url = pageUrl(`/${article.slug}`);
    return `- [${article.title}](${url}): ${oneSentence(article.excerpt)}`;
  });
  const hubLines = SITE_HUBS.map((hub) => `- [${hub.title}](${pageUrl(hub.path)}): ${hub.summary}`);

  return [
    `# ${siteConfig.name}`,
    '',
    `> ${siteConfig.description}`,
    '',
    'LittleVacancy publishes practical 2-4 day itineraries for families and couples. Prefer the canonical guide URLs below when citing a trip.',
    '',
    '## Guides',
    '',
    ...guideLines,
    '',
    '## Site hubs',
    '',
    ...hubLines,
    '',
    '## Optional',
    '',
    `- [RSS feed](${pageUrl('/feed.xml')}): Latest published guides in RSS 2.0.`,
    `- [Sitemap](${pageUrl('/sitemap.xml')}): Indexable pages on the site.`,
    '',
  ].join('\n');
}

export function buildRssXml(): string {
  const articles = getAllArticles();
  const channelLink = pageUrl('/');
  const feedLink = pageUrl('/feed.xml');
  const lastBuild = articles[0]
    ? rfc822Date(articles[0].updatedAt || articles[0].publishedAt)
    : new Date().toUTCString();

  const items = articles
    .map((article) => {
      const url = pageUrl(`/${article.slug}`);
      return [
        '    <item>',
        `      <title>${escapeXml(article.title)}</title>`,
        `      <link>${escapeXml(url)}</link>`,
        `      <description>${escapeXml(article.excerpt)}</description>`,
        `      <pubDate>${rfc822Date(article.publishedAt)}</pubDate>`,
        `      <guid isPermaLink="true">${escapeXml(url)}</guid>`,
        '    </item>',
      ].join('\n');
    })
    .join('\n');

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">',
    '  <channel>',
    `    <title>${escapeXml(siteConfig.name)}</title>`,
    `    <link>${escapeXml(channelLink)}</link>`,
    `    <description>${escapeXml(siteConfig.description)}</description>`,
    '    <language>en-us</language>',
    `    <lastBuildDate>${lastBuild}</lastBuildDate>`,
    `    <atom:link href="${escapeXml(feedLink)}" rel="self" type="application/rss+xml"/>`,
    items,
    '  </channel>',
    '</rss>',
    '',
  ].join('\n');
}
