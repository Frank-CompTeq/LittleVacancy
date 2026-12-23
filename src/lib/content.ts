import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import readingTime from 'reading-time';
import type { Article, Category, Destination, HubCity, Author, NavigationItem } from '@/types';

const contentDirectory = path.join(process.cwd(), 'content');

const CATEGORY_ORDER = [
  'weekend-getaways',
  'long-weekends',
  'family-escapes',
  'couples-retreats',
  'road-trips',
];

/** Top-level URLs an article slug must not take over. */
const RESERVED_ARTICLE_SLUGS = new Set([
  'about',
  'admin',
  'api',
  'articles',
  'categories',
  'category',
  'contact',
  'destination',
  'destinations',
  'feed',
  'feed.xml',
  'for',
  'from',
  'llms.txt',
  'newsletter',
  'privacy',
  'region',
  'search',
  'studio',
  'terms',
  'tips',
]);

const REQUIRED_ARTICLE_FIELDS = [
  'title',
  'excerpt',
  'featuredImage',
  'featuredImageAlt',
  'categorySlug',
  'destinationSlug',
  'authorSlug',
  'audience',
  'duration',
  'publishedAt',
] as const;

export const AUDIENCES = [
  {
    slug: 'family' as const,
    name: 'Family getaways',
    description: 'Short trips that work with kids along, from one easy base when we can manage it.',
  },
  {
    slug: 'couples' as const,
    name: 'Couples getaways',
    description: 'Two to four days for two people, with room to walk, eat, and not over-schedule.',
  },
];

export function isAudienceSlug(value: string): value is 'family' | 'couples' {
  return value === 'family' || value === 'couples';
}

export function regionToSlug(region: string): string {
  return region
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

function getContentFiles(dir: string): string[] {
  const fullPath = path.join(contentDirectory, dir);
  if (!fs.existsSync(fullPath)) return [];
  return fs.readdirSync(fullPath).filter((file) =>
    file.endsWith('.mdx') || file.endsWith('.md') || file.endsWith('.json')
  );
}

function parseContentFile<T>(dir: string, filename: string): T & { content?: string; slug: string } {
  const fullPath = path.join(contentDirectory, dir, filename);
  const fileContents = fs.readFileSync(fullPath, 'utf8');

  if (filename.endsWith('.json')) {
    const data = JSON.parse(fileContents);
    return {
      ...data,
      slug: filename.replace('.json', ''),
    };
  }

  const { data, content } = matter(fileContents);
  const slug = filename.replace(/\.mdx?$/, '');

  return {
    ...data,
    content,
    slug,
  } as T & { content?: string; slug: string };
}

function sortCategories(categories: Category[]): Category[] {
  return categories.slice().sort((a, b) => {
    const ai = CATEGORY_ORDER.indexOf(a.slug);
    const bi = CATEGORY_ORDER.indexOf(b.slug);
    const aRank = ai === -1 ? CATEGORY_ORDER.length : ai;
    const bRank = bi === -1 ? CATEGORY_ORDER.length : bi;
    if (aRank !== bRank) return aRank - bRank;
    return a.name.localeCompare(b.name);
  });
}

interface ArticleFrontmatter {
  title?: unknown;
  excerpt?: unknown;
  featuredImage?: unknown;
  featuredImageAlt?: unknown;
  categorySlug?: unknown;
  destinationSlug?: unknown;
  authorSlug?: unknown;
  audience?: unknown;
  duration?: unknown;
  publishedAt?: unknown;
  updatedAt?: unknown;
  metaTitle?: unknown;
  metaDescription?: unknown;
  tags?: unknown;
  season?: unknown;
  faqs?: unknown;
  content?: string;
  slug: string;
}

function articleError(slug: string, message: string): Error {
  return new Error(`content/articles/${slug}.mdx: ${message}`);
}

function readRequired(data: ArticleFrontmatter): Record<(typeof REQUIRED_ARTICLE_FIELDS)[number], string> {
  const missing = REQUIRED_ARTICLE_FIELDS.filter((field) => {
    const value = data[field];
    return typeof value !== 'string' || value.trim() === '';
  });
  if (missing.length > 0) {
    throw articleError(data.slug, `missing required frontmatter: ${missing.join(', ')}.`);
  }

  const values = {} as Record<(typeof REQUIRED_ARTICLE_FIELDS)[number], string>;
  for (const field of REQUIRED_ARTICLE_FIELDS) {
    values[field] = (data[field] as string).trim();
  }
  return values;
}

function validateArticleFrontmatter(data: ArticleFrontmatter): {
  title: string;
  excerpt: string;
  featuredImage: string;
  featuredImageAlt: string;
  categorySlug: string;
  destinationSlug: string;
  authorSlug: string;
  audience: 'family' | 'couples' | 'both';
  duration: string;
  publishedAt: string;
  updatedAt?: string;
  metaTitle?: string;
  metaDescription?: string;
  tags: string[];
  season?: 'winter' | 'spring' | 'summer' | 'fall';
  faqs: { question: string; answer: string }[];
} {
  const {
    title,
    excerpt,
    featuredImage,
    featuredImageAlt,
    categorySlug,
    destinationSlug,
    authorSlug,
    duration,
    publishedAt,
    audience,
  } = readRequired(data);

  if (audience !== 'family' && audience !== 'couples' && audience !== 'both') {
    throw articleError(
      data.slug,
      `audience must be "family", "couples", or "both" (received "${audience}").`
    );
  }

  if (Number.isNaN(Date.parse(publishedAt))) {
    throw articleError(data.slug, `publishedAt "${publishedAt}" is not a valid date. Use YYYY-MM-DD.`);
  }

  let updatedAt: string | undefined;
  if (data.updatedAt !== undefined && data.updatedAt !== null && data.updatedAt !== '') {
    if (typeof data.updatedAt !== 'string' || Number.isNaN(Date.parse(data.updatedAt))) {
      throw articleError(data.slug, 'updatedAt must be a YYYY-MM-DD date when it is set.');
    }
    updatedAt = data.updatedAt.trim();
  }

  if (RESERVED_ARTICLE_SLUGS.has(data.slug)) {
    throw articleError(
      data.slug,
      `slug "${data.slug}" is reserved for a site page. Rename the file.`
    );
  }

  let tags: string[] = [];
  if (data.tags !== undefined) {
    if (!Array.isArray(data.tags) || data.tags.some((tag) => typeof tag !== 'string' || tag.trim() === '')) {
      throw articleError(data.slug, 'tags must be a list of non-empty strings.');
    }
    tags = data.tags.map((tag) => tag.trim());
  }

  let season: 'winter' | 'spring' | 'summer' | 'fall' | undefined;
  if (typeof data.season === 'string') {
    const value = data.season.trim().toLowerCase();
    if (value === 'winter' || value === 'spring' || value === 'summer' || value === 'fall') {
      season = value;
    }
  }

  let faqs: { question: string; answer: string }[] = [];
  if (data.faqs !== undefined) {
    if (!Array.isArray(data.faqs)) {
      throw articleError(data.slug, 'faqs must be a list of { question, answer } items.');
    }
    faqs = data.faqs.map((faq, index) => {
      if (
        !faq ||
        typeof faq !== 'object' ||
        typeof (faq as { question?: unknown }).question !== 'string' ||
        typeof (faq as { answer?: unknown }).answer !== 'string' ||
        (faq as { question: string }).question.trim() === '' ||
        (faq as { answer: string }).answer.trim() === ''
      ) {
        throw articleError(data.slug, `faqs[${index}] needs both a question and an answer.`);
      }
      return {
        question: (faq as { question: string }).question.trim(),
        answer: (faq as { answer: string }).answer.trim(),
      };
    });
  }

  const metaTitle = typeof data.metaTitle === 'string' && data.metaTitle.trim() ? data.metaTitle.trim() : undefined;
  const metaDescription =
    typeof data.metaDescription === 'string' && data.metaDescription.trim()
      ? data.metaDescription.trim()
      : undefined;

  return {
    title,
    excerpt,
    featuredImage,
    featuredImageAlt,
    categorySlug,
    destinationSlug,
    authorSlug,
    audience,
    duration,
    publishedAt,
    updatedAt,
    metaTitle,
    metaDescription,
    tags,
    season,
    faqs,
  };
}

// ============================================
// Categories
// ============================================
export function getAllCategories(): Category[] {
  const files = getContentFiles('categories').filter((file) => file.endsWith('.json'));
  return sortCategories(files.map((file) => parseContentFile<Category>('categories', file)));
}

export function getCategoryBySlug(slug: string): Category | undefined {
  return getAllCategories().find((cat) => cat.slug === slug);
}

// ============================================
// Destinations
// ============================================
export function getAllDestinations(): Destination[] {
  const files = getContentFiles('destinations').filter((file) => file.endsWith('.json'));
  return files.map((file) => parseContentFile<Destination>('destinations', file));
}

export function getDestinationBySlug(slug: string): Destination | undefined {
  return getAllDestinations().find((dest) => dest.slug === slug);
}

export interface RegionGroup {
  name: string;
  slug: string;
  destinations: Destination[];
}

export function getAllRegions(): RegionGroup[] {
  const groups = new Map<string, Destination[]>();
  for (const destination of getAllDestinations()) {
    if (!destination.region) continue;
    const list = groups.get(destination.region) ?? [];
    list.push(destination);
    groups.set(destination.region, list);
  }

  return [...groups.entries()]
    .map(([name, destinations]) => ({
      name,
      slug: regionToSlug(name),
      destinations: destinations.slice().sort((a, b) => a.name.localeCompare(b.name)),
    }))
    .sort((a, b) => a.name.localeCompare(b.name));
}

export function getRegionBySlug(slug: string): RegionGroup | undefined {
  return getAllRegions().find((region) => region.slug === slug);
}

// ============================================
// Hub Cities
// ============================================
export function getAllHubCities(): HubCity[] {
  const files = getContentFiles('hub-cities').filter((file) => file.endsWith('.json'));
  return files
    .map((file) => parseContentFile<HubCity>('hub-cities', file))
    .sort((a, b) => a.name.localeCompare(b.name));
}

export function getHubCityBySlug(slug: string): HubCity | undefined {
  return getAllHubCities().find((city) => city.slug === slug);
}

// ============================================
// Authors
// ============================================
export function getAllAuthors(): Author[] {
  const files = getContentFiles('authors').filter((file) => file.endsWith('.json'));
  return files.map((file) => parseContentFile<Author>('authors', file));
}

export function getAuthorBySlug(slug: string): Author | undefined {
  return getAllAuthors().find((author) => author.slug === slug);
}

// ============================================
// Articles
// ============================================
export function getAllArticles(): Article[] {
  const files = getContentFiles('articles').filter((file) => file.endsWith('.mdx') || file.endsWith('.md'));
  const categories = getAllCategories();
  const destinations = getAllDestinations();
  const authors = getAllAuthors();

  return files.map((file) => {
    const data = parseContentFile<ArticleFrontmatter>('articles', file);
    const frontmatter = validateArticleFrontmatter(data);
    const category = categories.find((c) => c.slug === frontmatter.categorySlug);
    const destination = destinations.find((d) => d.slug === frontmatter.destinationSlug);
    const author = authors.find((a) => a.slug === frontmatter.authorSlug);

    if (!category) {
      throw articleError(
        data.slug,
        `categorySlug "${frontmatter.categorySlug}" does not match a file in content/categories/.`
      );
    }
    if (!destination) {
      throw articleError(
        data.slug,
        `destinationSlug "${frontmatter.destinationSlug}" does not match a file in content/destinations/.`
      );
    }
    if (!author) {
      throw articleError(
        data.slug,
        `authorSlug "${frontmatter.authorSlug}" does not match a file in content/authors/.`
      );
    }

    const stats = readingTime(data.content || '');

    return {
      id: data.slug,
      title: frontmatter.title,
      slug: data.slug,
      excerpt: frontmatter.excerpt,
      content: data.content || '',
      featuredImage: frontmatter.featuredImage,
      featuredImageAlt: frontmatter.featuredImageAlt,
      category,
      destination,
      author,
      audience: frontmatter.audience,
      duration: frontmatter.duration,
      readTime: Math.max(1, Math.ceil(stats.minutes)),
      publishedAt: frontmatter.publishedAt,
      updatedAt: frontmatter.updatedAt,
      metaTitle: frontmatter.metaTitle || frontmatter.title,
      metaDescription: frontmatter.metaDescription || frontmatter.excerpt,
      tags: frontmatter.tags,
      season: frontmatter.season,
      faqs: frontmatter.faqs,
    };
  }).sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime());
}

export function getArticleBySlug(slug: string): Article | undefined {
  return getAllArticles().find((article) => article.slug === slug);
}

export function getArticlesByCategory(categorySlug: string): Article[] {
  return getAllArticles().filter((article) => article.category.slug === categorySlug);
}

export function getArticlesByDestination(destinationSlug: string): Article[] {
  return getAllArticles().filter((article) => article.destination.slug === destinationSlug);
}

export function getArticlesByRegion(regionName: string): Article[] {
  return getAllArticles().filter((article) => article.destination.region === regionName);
}

export function getArticlesByAudience(audience: 'family' | 'couples'): Article[] {
  return getAllArticles().filter((article) =>
    article.audience === audience || article.audience === 'both'
  );
}

export function searchArticles(query: string): Article[] {
  const articles = getAllArticles();
  const normalized = query.trim().toLowerCase();
  if (!normalized) return articles;

  return articles.filter((article) => {
    const haystack = [
      article.title,
      article.excerpt,
      article.destination.name,
      article.destination.region,
      article.category.name,
      article.duration,
      article.audience,
      article.author.name,
      ...article.tags,
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(normalized);
  });
}

export function getFeaturedArticles(limit: number = 3): Article[] {
  return getAllArticles().slice(0, limit);
}

export function getMainNavigation(): NavigationItem[] {
  const regions = getAllRegions();
  const categories = getAllCategories();
  const hubs = getAllHubCities();

  return [
    {
      label: 'Destinations',
      href: '/destinations',
      children: [
        ...regions.map((region) => ({
          label: region.name,
          href: `/region/${region.slug}`,
        })),
        { label: 'View all', href: '/destinations' },
      ],
    },
    {
      label: 'Guides',
      href: '/articles',
      children: [
        ...categories.map((category) => ({
          label: category.name,
          href: `/category/${category.slug}`,
        })),
        { label: 'All categories', href: '/categories' },
      ],
    },
    {
      label: 'Cities',
      href: '/from',
      children: [
        ...hubs.map((city) => ({
          label: city.name,
          href: `/from/${city.slug}`,
        })),
        { label: 'View all', href: '/from' },
      ],
    },
    {
      label: 'About',
      href: '/about',
    },
  ];
}
