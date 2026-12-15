import Image from 'next/image';
import Link from 'next/link';
import { Destination } from '@/types';

interface FeaturedDestinationsProps {
  destinations: Destination[];
}

export function FeaturedDestinations({ destinations }: FeaturedDestinationsProps) {
  return (
    <section className="section">
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-8">
          <h2 className="font-display text-4xl md:text-5xl font-medium text-primary">
            Places
          </h2>
          <Link href="/destinations" className="mt-4 md:mt-0 text-accent hover:text-accent-dark">
            All destinations
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-x-4 gap-y-8">
          {destinations.slice(0, 6).map((destination) => (
            <Link key={destination.slug} href={`/destination/${destination.slug}`} className="group">
              <figure>
                <div className="relative aspect-[4/3] overflow-hidden bg-primary">
                  {destination.featuredImage ? (
                    <Image
                      src={destination.featuredImage}
                      alt={destination.name}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      sizes="(max-width: 768px) 50vw, 33vw"
                    />
                  ) : (
                    <div className="absolute inset-0 bg-primary" />
                  )}
                </div>
                <figcaption className="pt-3">
                  <h3 className="font-display text-2xl text-primary group-hover:text-accent">
                    {destination.name}
                  </h3>
                  <p className="font-index mt-1 text-xs text-gray-700">{destination.region}</p>
                </figcaption>
              </figure>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
