import { MetadataRoute } from 'next';
import {
  getAllArticles,
  getAllCategories,
  getAllDestinations,
  getAllHubCities,
  getAllRegions,
  getArticlesByAudience,
  getArticlesByCategory,
  getArticlesByDestination,
  getArticlesByRegion,
  AUDIENCES,
} from '@/lib/content';
import { getSiteUrl } from '@/lib/config';

const baseUrl = getSiteUrl();

function pageUrl(path: string): string {
  return path === '/' ? baseUrl : `${baseUrl}${path}`;
}

function hubHasArticles(destinationSlugs: string[] | undefined, articleDestinationSlugs: Set<string>): boolean {
  if (!destinationSlugs || destinationSlugs.length === 0) return false;
  return destinationSlugs.some((slug) => articleDestinationSlugs.has(slug));
}

export default function sitemap(): MetadataRoute.Sitemap {
  const articles = getAllArticles();
  const categories = getAllCategories().filter((category) => getArticlesByCategory(category.slug).length > 0);
  const destinations = getAllDestinations().filter(
    (destination) => getArticlesByDestination(destination.slug).length > 0
  );
  const articleDestinationSlugs = new Set(articles.map((article) => article.destination.slug));
  const hubCities = getAllHubCities().filter((city) =>
    hubHasArticles(city.nearbyDestinations, articleDestinationSlugs)
  );
  const regions = getAllRegions().filter((region) => getArticlesByRegion(region.name).length > 0);
  const audiences = AUDIENCES.filter((audience) => getArticlesByAudience(audience.slug).length > 0);

  const staticEntries = [
    { path: '/', changeFrequency: 'daily', priority: 1 },
    { path: '/destinations', changeFrequency: 'weekly', priority: 0.9 },
    { path: '/articles', changeFrequency: 'weekly', priority: 0.9 },
    { path: '/categories', changeFrequency: 'weekly', priority: 0.8 },
    { path: '/from', changeFrequency: 'weekly', priority: 0.8 },
    { path: '/about', changeFrequency: 'monthly', priority: 0.5 },
    { path: '/contact', changeFrequency: 'yearly', priority: 0.4 },
    { path: '/newsletter', changeFrequency: 'monthly', priority: 0.4 },
    { path: '/privacy', changeFrequency: 'yearly', priority: 0.3 },
    { path: '/terms', changeFrequency: 'yearly', priority: 0.3 },
    ...audiences.map((audience) => ({
      path: `/for/${audience.slug}`,
      changeFrequency: 'weekly' as const,
      priority: 0.7,
    })),
  ] as const;

  const newestArticle = articles.find((article) => article.updatedAt || article.publishedAt);
  const siteUpdated = new Date(newestArticle?.updatedAt || newestArticle?.publishedAt || '2026-01-01T00:00:00Z');

  const staticPages: MetadataRoute.Sitemap = staticEntries.map((page) => ({
    url: pageUrl(page.path),
    lastModified: siteUpdated,
    changeFrequency: page.changeFrequency,
    priority: page.priority,
  }));

  const articlePages: MetadataRoute.Sitemap = articles.map((article) => ({
    url: pageUrl(`/${article.slug}`),
    lastModified: new Date(article.updatedAt || article.publishedAt),
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }));

  const categoryPages: MetadataRoute.Sitemap = categories.map((category) => ({
    url: pageUrl(`/category/${category.slug}`),
    lastModified: siteUpdated,
    changeFrequency: 'weekly' as const,
    priority: 0.7,
  }));

  const destinationPages: MetadataRoute.Sitemap = destinations.map((destination) => ({
    url: pageUrl(`/destination/${destination.slug}`),
    lastModified: siteUpdated,
    changeFrequency: 'weekly' as const,
    priority: 0.7,
  }));

  const hubCityPages: MetadataRoute.Sitemap = hubCities.map((city) => ({
    url: pageUrl(`/from/${city.slug}`),
    lastModified: siteUpdated,
    changeFrequency: 'weekly' as const,
    priority: 0.7,
  }));

  const regionPages: MetadataRoute.Sitemap = regions.map((region) => ({
    url: pageUrl(`/region/${region.slug}`),
    lastModified: siteUpdated,
    changeFrequency: 'weekly' as const,
    priority: 0.7,
  }));

  return [
    ...staticPages,
    ...articlePages,
    ...categoryPages,
    ...destinationPages,
    ...hubCityPages,
    ...regionPages,
  ];
}
