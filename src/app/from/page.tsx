import { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { PageHeader } from '@/components/shared';
import { getAllHubCities } from '@/lib/content';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Find Getaways From Your City',
  description: 'Weekend getaways from the departure cities LittleVacancy currently covers.',
  path: '/from',
});

export default function FromPage() {
  const hubCities = getAllHubCities();

  return (
    <>
      <PageHeader
        title="Find Getaways From Your City"
        description="Pick a departure city to see short trips we have written up from there."
        badge="Where are you?"
      />

      <section className="section">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {hubCities.map((city) => (
              <Link
                key={city.slug}
                href={`/from/${city.slug}`}
                className="group"
              >
                <article className="relative aspect-[16/9] rounded-xl overflow-hidden">
                  {city.featuredImage ? (
                    <Image
                      src={city.featuredImage}
                      alt={city.name}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                  ) : (
                    <div className="absolute inset-0 bg-gradient-to-br from-primary to-primary-dark" />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
                  <div className="absolute inset-0 p-6 flex flex-col justify-end">
                    <h2 className="font-display text-2xl font-bold text-white group-hover:text-accent-light transition-colors">
                      {city.name}
                    </h2>
                    <p className="text-gray-300">
                      {city.state}, {city.country}
                    </p>
                    <p className="text-gray-400 text-sm mt-1">
                      {city.nearbyDestinations?.length || 0} nearby destinations
                    </p>
                  </div>
                </article>
              </Link>
            ))}
          </div>

          <div className="mt-16 text-center">
            <p className="text-gray-600 mb-4">
              Your city is not listed yet. A departure city is added when there are trips to write from it.
            </p>
            <Link href="/contact" className="btn btn-outline">
              Request a city
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
