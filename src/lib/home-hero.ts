import { cacheLife } from 'next/cache';
import { getAllArticles } from '@/lib/content';
import { pickWeeklyHero, type HeroArticleCandidate, type HomeHero } from '@/lib/weekly-hero';

/**
 * The homepage hero for the current ISO week in America/Toronto.
 *
 * `cacheLife('days')` revalidates this on the Node server about once a day,
 * so the week can change without a content push. Hostinger runs the app
 * with `next start`, which keeps that cache and refreshes it in the
 * background after the revalidate window. A Tuesday or Thursday content
 * push still rebuilds immediately.
 *
 * Only the chosen image is returned. The other candidates are not rendered.
 */
export async function getHomeHero(): Promise<HomeHero> {
  'use cache';
  cacheLife('days');

  const articles: HeroArticleCandidate[] = getAllArticles().map((article) => ({
    slug: article.slug,
    title: article.title,
    featuredImage: article.featuredImage,
    featuredImageAlt: article.featuredImageAlt,
    publishedAt: article.publishedAt,
    tags: article.tags,
    category: article.category.name,
    excerpt: article.excerpt,
    season: article.season,
  }));

  return pickWeeklyHero(articles, new Date());
}
