import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { PageHeader } from '@/components/shared';
import { ArticleGrid } from '@/components/articles';
import { getAllRegions, getRegionBySlug, getArticlesByRegion } from '@/lib/content';
import { buildPageMetadata, notFoundMetadata } from '@/lib/seo';

export function generateStaticParams() {
  return getAllRegions().map((region) => ({ slug: region.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const region = getRegionBySlug(slug);

  if (!region) {
    return notFoundMetadata;
  }

  const hasArticles = getArticlesByRegion(region.name).length > 0;

  return buildPageMetadata({
    title: `${region.name} getaways`,
    description: `Short trips in the ${region.name}: ${region.destinations.map((destination) => destination.name).join(', ')}.`,
    path: `/region/${region.slug}`,
    ...(hasArticles ? {} : { robots: { index: false, follow: true } }),
  });
}

export default async function RegionPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const region = getRegionBySlug(slug);

  if (!region) {
    notFound();
  }

  const articles = getArticlesByRegion(region.name);

  return (
    <>
      <PageHeader
        title={region.name}
        description={`${region.destinations.length} ${region.destinations.length === 1 ? 'destination' : 'destinations'} in this region.`}
        badge="Region"
      />

      <section className="section">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6 mb-16">
            {region.destinations.map((destination) => (
              <Link
                key={destination.slug}
                href={`/destination/${destination.slug}`}
                className="group"
              >
                <article className="relative aspect-[4/3] rounded-xl overflow-hidden">
                  {destination.featuredImage ? (
                    <Image
                      src={destination.featuredImage}
                      alt={destination.name}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                      sizes="(max-width: 640px) 50vw, 33vw"
                    />
                  ) : (
                    <div className="absolute inset-0 bg-gradient-to-br from-primary to-accent" />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                  <div className="absolute inset-0 p-4 flex flex-col justify-end">
                    <h2 className="font-display text-lg font-semibold text-white group-hover:text-accent-light transition-colors">
                      {destination.name}
                    </h2>
                    <p className="text-gray-300 text-sm">{destination.country}</p>
                  </div>
                </article>
              </Link>
            ))}
          </div>

          <h2 className="font-display text-2xl md:text-3xl font-bold text-primary mb-6">
            Guides in the {region.name}
          </h2>
          {articles.length > 0 ? (
            <ArticleGrid articles={articles} columns={3} />
          ) : (
            <p className="text-gray-600">No guides in this region yet.</p>
          )}
        </div>
      </section>
    </>
  );
}
