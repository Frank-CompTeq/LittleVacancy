import { Suspense } from 'react';
import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { PageHeader } from '@/components/shared';
import { ArticleGrid } from '@/components/articles';
import { getAllHubCities, getHubCityBySlug, getAllDestinations, getAllArticles, getArticlesByDestination, isAudienceSlug } from '@/lib/content';
import { buildPageMetadata, notFoundMetadata } from '@/lib/seo';

export async function generateStaticParams() {
  const hubCities = getAllHubCities();
  return hubCities.map((city) => ({
    slug: city.slug,
  }));
}

export async function generateMetadata({
  params
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params;
  const hubCity = getHubCityBySlug(slug);

  if (!hubCity) {
    return notFoundMetadata;
  }

  const nearby = hubCity.nearbyDestinations ?? [];
  const hasArticles = nearby.some((destinationSlug) => getArticlesByDestination(destinationSlug).length > 0);

  return buildPageMetadata({
    title: `Weekend getaways from ${hubCity.name}`,
    description: `Short trips from ${hubCity.name}, ${hubCity.state}, for families and couples.`,
    path: `/from/${hubCity.slug}`,
    image: hubCity.featuredImage,
    imageAlt: hubCity.name,
    ...(hasArticles ? {} : { robots: { index: false, follow: true } }),
  });
}

export default async function FromCityPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ audience?: string }>;
}) {
  const { slug } = await params;
  const hubCity = getHubCityBySlug(slug);

  if (!hubCity) {
    notFound();
  }

  const allDestinations = getAllDestinations();
  const nearbyDestinations = hubCity.nearbyDestinations
    ? allDestinations.filter((destination) => hubCity.nearbyDestinations?.includes(destination.slug))
    : allDestinations.slice(0, 6);

  return (
    <>
      <PageHeader
        title={`Weekend Getaways from ${hubCity.name}`}
        description={hubCity.description || `Short trips from ${hubCity.name}, ${hubCity.state}.`}
        badge={hubCity.state}
      />

      <section className="section">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <div className="bg-secondary-light rounded-xl p-6 text-center">
              <p className="font-display text-3xl font-bold text-accent mb-1">
                {nearbyDestinations.length}
              </p>
              <p className="text-gray-600">
                {nearbyDestinations.length === 1 ? 'Destination' : 'Destinations'}
              </p>
            </div>
            <div className="bg-secondary-light rounded-xl p-6 text-center">
              <p className="font-display text-3xl font-bold text-accent mb-1">
                {hubCity.state}
              </p>
              <p className="text-gray-600">Departure state</p>
            </div>
            <div className="bg-secondary-light rounded-xl p-6 text-center">
              <p className="font-display text-3xl font-bold text-accent mb-1">
                2–4 days
              </p>
              <p className="text-gray-600">Trip length</p>
            </div>
          </div>

          {(hubCity.slug === 'dallas' || hubCity.slug === 'houston') && (
            <p className="text-gray-700 max-w-3xl mb-10">
              A San Antonio weekend getaway is one of the easier drives from {hubCity.name}. Start with the{' '}
              <Link href="/destination/san-antonio-tx" className="text-accent hover:text-accent-dark">
                San Antonio weekend getaway page
              </Link>
              , then use the{' '}
              <Link href="/family-weekend-san-antonio" className="text-accent hover:text-accent-dark">
                family weekend in San Antonio
              </Link>{' '}
              if you are traveling with kids.
            </p>
          )}

          <div className="mb-16">
            <h2 className="font-display text-2xl md:text-3xl font-bold text-primary mb-6">
              Destinations from {hubCity.name}
            </h2>
            {nearbyDestinations.length > 0 ? (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
                {nearbyDestinations.map((destination) => (
                  <Link
                    key={destination.slug}
                    href={`/destination/${destination.slug}`}
                    className="group"
                  >
                    <article className="relative aspect-[4/3] rounded-xl overflow-hidden">
                      {destination.featuredImage && (
                        <Image
                          src={destination.featuredImage}
                          alt={destination.name}
                          fill
                          className="object-cover transition-transform duration-500 group-hover:scale-110"
                          sizes="(max-width: 640px) 50vw, 33vw"
                        />
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                      <div className="absolute inset-0 p-4 flex flex-col justify-end">
                        <h3 className="font-display text-lg font-semibold text-white group-hover:text-accent-light transition-colors">
                          {destination.name}
                        </h3>
                        <p className="text-gray-300 text-sm">
                          {destination.region}
                        </p>
                      </div>
                    </article>
                  </Link>
                ))}
              </div>
            ) : (
              <p className="text-gray-600">No nearby destinations are listed for {hubCity.name} yet.</p>
            )}
          </div>

          <Suspense fallback={<p className="text-gray-600">Loading guides…</p>}>
            <FromCityGuides
              hubSlug={hubCity.slug}
              destinationSlugs={nearbyDestinations.map((destination) => destination.slug)}
              searchParams={searchParams}
            />
          </Suspense>
        </div>
      </section>
    </>
  );
}

async function FromCityGuides({
  hubSlug,
  destinationSlugs,
  searchParams,
}: {
  hubSlug: string;
  destinationSlugs: string[];
  searchParams: Promise<{ audience?: string }>;
}) {
  const { audience: audienceParam } = await searchParams;
  const audience = audienceParam && isAudienceSlug(audienceParam) ? audienceParam : undefined;

  const relatedArticles = getAllArticles().filter((article) => {
    if (!destinationSlugs.includes(article.destination.slug)) return false;
    if (!audience) return true;
    return article.audience === audience || article.audience === 'both';
  });

  return (
    <>
      {relatedArticles.length > 0 && (
        <div className="mb-16">
          <h2 className="font-display text-2xl md:text-3xl font-bold text-primary mb-2">
            Travel guides for this trip
          </h2>
          <p className="text-gray-600 mb-6">
            {relatedArticles.length} {relatedArticles.length === 1 ? 'guide' : 'guides'}
            {audience === 'family' ? ' for families' : audience === 'couples' ? ' for couples' : ''}
          </p>
          <ArticleGrid articles={relatedArticles} columns={3} />
        </div>
      )}

      {relatedArticles.length === 0 && (
        <p className="text-gray-600 mb-16">
          {audience
            ? 'No guides in that group for these destinations yet.'
            : 'No guides for these destinations yet.'}
        </p>
      )}

      <div className="bg-secondary-light rounded-2xl p-8">
        <h3 className="font-display text-xl font-bold text-primary mb-6 text-center">
          What type of trip are you planning?
        </h3>
        <div className="grid md:grid-cols-2 gap-4 max-w-2xl mx-auto">
          <Link
            href={audience === 'family' ? `/from/${hubSlug}` : `/from/${hubSlug}?audience=family`}
            className={`flex items-center gap-4 p-4 bg-white rounded-xl hover:shadow-lg transition-shadow ${audience === 'family' ? 'ring-2 ring-accent' : ''}`}
            aria-current={audience === 'family' ? 'true' : undefined}
          >
            <span className="text-3xl">👨‍👩‍👧‍👦</span>
            <div>
              <p className="font-semibold text-primary">Family getaway</p>
              <p className="text-sm text-gray-500">Trips written with kids in mind</p>
            </div>
          </Link>
          <Link
            href={audience === 'couples' ? `/from/${hubSlug}` : `/from/${hubSlug}?audience=couples`}
            className={`flex items-center gap-4 p-4 bg-white rounded-xl hover:shadow-lg transition-shadow ${audience === 'couples' ? 'ring-2 ring-accent' : ''}`}
            aria-current={audience === 'couples' ? 'true' : undefined}
          >
            <span className="text-3xl">💑</span>
            <div>
              <p className="font-semibold text-primary">Couples retreat</p>
              <p className="text-sm text-gray-500">Trips written for two</p>
            </div>
          </Link>
        </div>
      </div>
    </>
  );
}
