import { Suspense } from 'react';
import { Metadata } from 'next';
import { PageHeader } from '@/components/shared';
import { ArticleGrid } from '@/components/articles';
import { searchArticles } from '@/lib/content';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Search guides',
  description: 'Search LittleVacancy guides by place, trip type, or keyword.',
  path: '/search',
  robots: { index: false, follow: true },
});

export default function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string | string[] }>;
}) {
  return (
    <>
      <PageHeader
        title="Search guides"
        description="Look through published guides by destination, region, or the kind of trip."
        badge="Search"
      />

      <section className="section">
        <div className="container mx-auto px-4 md:px-8">
          <Suspense fallback={<SearchForm query="" />}>
            <SearchResults searchParams={searchParams} />
          </Suspense>
        </div>
      </section>
    </>
  );
}

function SearchForm({ query }: { query: string }) {
  return (
    <form action="/search" method="get" className="flex flex-col sm:flex-row gap-3 max-w-2xl mb-10">
      <label htmlFor="q" className="sr-only">Search guides</label>
      <input
        id="q"
        name="q"
        type="search"
        defaultValue={query}
        placeholder="Savannah, family, hiking"
        className="flex-1 px-4 py-3 rounded-lg border border-gray-300 bg-white text-gray-800 focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none"
      />
      <button type="submit" className="btn btn-accent">
        Search
      </button>
    </form>
  );
}

async function SearchResults({
  searchParams,
}: {
  searchParams: Promise<{ q?: string | string[] }>;
}) {
  const params = await searchParams;
  const raw = params.q;
  const query = (Array.isArray(raw) ? raw[0] : raw || '').trim();
  const articles = searchArticles(query);

  return (
    <>
      <SearchForm query={query} />
      {query ? (
        <p className="text-gray-600 mb-8">
          {articles.length} {articles.length === 1 ? 'guide' : 'guides'} for “{query}”
        </p>
      ) : (
        <p className="text-gray-600 mb-8">
          {articles.length} published {articles.length === 1 ? 'guide' : 'guides'}
        </p>
      )}
      {articles.length > 0 ? (
        <ArticleGrid articles={articles} columns={3} />
      ) : (
        <p className="text-gray-600">No guides match that search.</p>
      )}
    </>
  );
}
