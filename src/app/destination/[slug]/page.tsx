import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import Link from 'next/link';
import { PageHeader } from '@/components/shared';
import { ArticleGrid } from '@/components/articles';
import { getAllDestinations, getDestinationBySlug, getArticlesByDestination } from '@/lib/content';
import { buildPageMetadata, notFoundMetadata } from '@/lib/seo';

// Generate static params for all destinations
export async function generateStaticParams() {
  const destinations = getAllDestinations();
  return destinations.map((destination) => ({
    slug: destination.slug,
  }));
}

// Generate metadata for each destination
export async function generateMetadata({
  params
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params;
  const destination = getDestinationBySlug(slug);

  if (!destination) {
    return notFoundMetadata;
  }

  const description = `Weekend trips to ${destination.name}. ${destination.description}`;
  const hasArticles = getArticlesByDestination(slug).length > 0;

  return buildPageMetadata({
    title: `${destination.name} weekend getaways`,
    description,
    path: `/destination/${destination.slug}`,
    image: destination.featuredImage,
    imageAlt: destination.name,
    ...(hasArticles ? {} : { robots: { index: false, follow: true } }),
  });
}

export default async function DestinationPage({
  params
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params;
  const destination = getDestinationBySlug(slug);

  if (!destination) {
    notFound();
  }

  const destinationArticles = getArticlesByDestination(slug);

  return (
    <>
      <PageHeader
        title={destination.name}
        description={destination.description}
        image={destination.featuredImage}
        imageAlt={destination.name}
        badge={destination.region}
      />

      <section className="section">
        <div className="container mx-auto px-4 md:px-8">
          {/* Quick Facts */}
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <div className="bg-secondary-light rounded-xl p-6">
              <p className="font-index text-xs text-gray-700 mb-1">Region</p>
              <p className="font-display font-semibold text-primary text-lg">{destination.region}</p>
            </div>
            <div className="bg-secondary-light rounded-xl p-6">
              <p className="font-index text-xs text-gray-700 mb-1">Country</p>
              <p className="font-display font-semibold text-primary text-lg">{destination.country}</p>
            </div>
            <div className="bg-secondary-light rounded-xl p-6">
              <p className="font-index text-xs text-gray-700 mb-1">Guides</p>
              <p className="font-display font-semibold text-primary text-lg">
                {destinationArticles.length} {destinationArticles.length === 1 ? 'guide' : 'guides'}
              </p>
            </div>
          </div>

          {/* Articles Section */}
          <div className="mb-12">
            <h2 className="font-display text-2xl md:text-3xl font-bold text-primary mb-6">
              {destination.name} Travel Guides
            </h2>

            {destinationArticles.length > 0 ? (
              <ArticleGrid articles={destinationArticles} columns={3} />
            ) : (
              <div className="text-center py-12 bg-secondary-light rounded-xl">
                <p className="text-gray-600 text-lg mb-4">
                  No guides for {destination.name} yet.
                </p>
                <Link href="/articles" className="text-accent font-semibold">
                  Browse published guides
                </Link>
              </div>
            )}
          </div>

          {/* Newsletter CTA */}
          <div className="bg-primary rounded-2xl p-8 md:p-12 text-center">
            <h3 className="font-display text-2xl md:text-3xl font-bold text-white mb-4">
              Going to {destination.name}?
            </h3>
            <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
              Hours and prices change. If a detail in a guide is out of date, tell us and we will correct it.
            </p>
            <Link href="/contact" className="btn btn-accent">
              Send a correction
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
