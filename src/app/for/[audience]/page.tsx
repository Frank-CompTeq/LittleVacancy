import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import { PageHeader } from '@/components/shared';
import { ArticleGrid } from '@/components/articles';
import { AUDIENCES, getArticlesByAudience, isAudienceSlug } from '@/lib/content';
import { buildPageMetadata, notFoundMetadata } from '@/lib/seo';

export function generateStaticParams() {
  return AUDIENCES.map((audience) => ({ audience: audience.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ audience: string }>;
}): Promise<Metadata> {
  const { audience } = await params;
  const match = AUDIENCES.find((item) => item.slug === audience);

  if (!match) {
    return notFoundMetadata;
  }

  return buildPageMetadata({
    title: match.name,
    description: match.description,
    path: `/for/${match.slug}`,
  });
}

export default async function AudiencePage({
  params,
}: {
  params: Promise<{ audience: string }>;
}) {
  const { audience } = await params;
  if (!isAudienceSlug(audience)) {
    notFound();
  }

  const match = AUDIENCES.find((item) => item.slug === audience)!;
  const articles = getArticlesByAudience(audience);

  return (
    <>
      <PageHeader
        title={match.name}
        description={match.description}
        badge={audience === 'family' ? 'Families' : 'Couples'}
      />

      <section className="section">
        <div className="container mx-auto px-4 md:px-8">
          {articles.length > 0 ? (
            <>
              <p className="text-gray-600 mb-8">
                {articles.length} {articles.length === 1 ? 'guide' : 'guides'}
              </p>
              <ArticleGrid articles={articles} columns={3} />
            </>
          ) : (
            <p className="text-gray-600">No guides for this group yet.</p>
          )}
        </div>
      </section>
    </>
  );
}
