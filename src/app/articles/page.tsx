import { Metadata } from 'next';
import { PageHeader } from '@/components/shared';
import { ArticleGrid } from '@/components/articles';
import { getAllArticles } from '@/lib/content';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'All Guides',
  description: 'Every LittleVacancy guide for 2–4 day trips in North America.',
  path: '/articles',
});

export default function ArticlesPage() {
  const articles = getAllArticles();

  return (
    <>
      <PageHeader
        title="All Guides"
        description="Every published trip, newest first. A new guide shows up here as soon as its file is on the site."
        badge={`${articles.length} ${articles.length === 1 ? 'guide' : 'guides'}`}
      />

      <section className="section">
        <div className="container mx-auto px-4 md:px-8">
          {articles.length > 0 ? (
            <ArticleGrid articles={articles} columns={3} />
          ) : (
            <p className="text-gray-600">No guides published yet.</p>
          )}
        </div>
      </section>
    </>
  );
}
