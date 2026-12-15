'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui';
import type { HubCity } from '@/types';

interface HeroProps {
  hubCities?: HubCity[];
  destinationCount?: number;
  image?: string;
  imageAlt?: string;
  week?: {
    href: string;
    title: string;
  };
}

export function Hero({
  hubCities = [],
  destinationCount = 0,
  image,
  imageAlt = 'A place LittleVacancy writes about',
  week,
}: HeroProps) {
  const [selectedCity, setSelectedCity] = useState('');
  const [audience, setAudience] = useState<'family' | 'couples' | ''>('');

  const findHref = selectedCity && audience
    ? `/from/${selectedCity}?audience=${audience}`
    : selectedCity
      ? `/from/${selectedCity}`
      : audience
        ? `/for/${audience}`
        : '/destinations';

  function toggleAudience(value: 'family' | 'couples') {
    setAudience((current) => (current === value ? '' : value));
  }

  return (
    <section className="relative min-h-[70vh] bg-primary text-secondary-light">
      {image && (
        <Image
          src={image}
          alt={imageAlt}
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/55 to-primary/10" />

      <div className="relative z-10 flex min-h-[70vh] items-end">
        <div className="container mx-auto px-4 md:px-8 pb-10 md:pb-14 pt-28">
          <div className="max-w-3xl">
            <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-medium leading-[0.95] text-secondary-light">
              Discover your next
              <br />
              <span className="text-accent-light">little escape</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg text-secondary-light/90">
              Two to four day trips across North America.
            </p>
            {week && (
              <p className="mt-3 font-index text-xs text-secondary-light">
                This week:{' '}
                <Link
                  href={week.href}
                  className="underline decoration-secondary-light/50 underline-offset-4 hover:text-accent-light hover:decoration-accent-light"
                >
                  {week.title}
                </Link>
              </p>
            )}

            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center">
              <label htmlFor="hub-city" className="sr-only">Your city</label>
              <select
                id="hub-city"
                value={selectedCity}
                onChange={(e) => setSelectedCity(e.target.value)}
                className="min-h-11 bg-transparent border border-secondary-light/40 px-3 py-2 text-secondary-light focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-light"
              >
                <option value="" className="text-primary">Your departure city</option>
                {hubCities.map((city) => (
                  <option key={city.slug} value={city.slug} className="text-primary">
                    {city.name}, {city.state}
                  </option>
                ))}
              </select>

              <div className="flex gap-2">
                <button
                  type="button"
                  aria-pressed={audience === 'family'}
                  onClick={() => toggleAudience('family')}
                  className={`min-h-11 px-3 border text-sm ${
                    audience === 'family'
                      ? 'border-accent-light text-accent-light'
                      : 'border-secondary-light/40 text-secondary-light'
                  }`}
                >
                  Families
                </button>
                <button
                  type="button"
                  aria-pressed={audience === 'couples'}
                  onClick={() => toggleAudience('couples')}
                  className={`min-h-11 px-3 border text-sm ${
                    audience === 'couples'
                      ? 'border-accent-light text-accent-light'
                      : 'border-secondary-light/40 text-secondary-light'
                  }`}
                >
                  Couples
                </button>
              </div>

              <Button variant="accent" href={findHref}>
                Find a getaway
              </Button>
            </div>

            <p className="mt-6 font-index text-xs text-secondary-light/80">
              {destinationCount} {destinationCount === 1 ? 'destination' : 'destinations'} · 2–4 day trips
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
