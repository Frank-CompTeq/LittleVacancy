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

const heroControl =
  'min-h-11 border bg-primary/90 px-3 py-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-light';
const heroControlIdle = 'border-secondary-light text-secondary-light';
const heroControlActive = 'border-[#F3C4B0] text-[#F3C4B0]';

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
      {/* Smooth reading scrim: dense behind the copy, photo still visible at the top. */}
      <div
        className="absolute inset-0 bg-[linear-gradient(to_top,#1B3D2F_0%,rgba(27,61,47,0.94)_36%,rgba(27,61,47,0.86)_70%,rgba(27,61,47,0.62)_86%,rgba(27,61,47,0.34)_100%)] md:bg-[linear-gradient(to_top,#1B3D2F_0%,rgba(27,61,47,0.92)_42%,rgba(27,61,47,0.78)_68%,rgba(27,61,47,0.40)_100%)]"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 hidden bg-[linear-gradient(to_right,rgba(27,61,47,0.72)_0%,rgba(27,61,47,0.38)_42%,rgba(27,61,47,0.08)_100%)] md:block"
        aria-hidden="true"
      />

      <div className="relative z-10 flex min-h-[70vh] items-end">
        <div className="container mx-auto px-4 md:px-8 pb-10 md:pb-14 pt-28">
          <div className="max-w-3xl [text-shadow:0_1px_10px_rgba(15,42,31,0.55)]">
            <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-medium leading-[0.95] text-secondary-light">
              Discover your next
              <br />
              <span className="text-[#F3C4B0]">little escape</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg text-secondary-light">
              Two to four day trips across North America.
            </p>
            {week && (
              <p className="mt-3 font-index text-sm font-medium text-secondary-light">
                This week:{' '}
                <Link
                  href={week.href}
                  className="text-[#F3C4B0] underline decoration-[#F3C4B0]/80 underline-offset-4 hover:text-secondary-light hover:decoration-secondary-light"
                >
                  {week.title}
                </Link>
              </p>
            )}

            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center [text-shadow:none]">
              <label htmlFor="hub-city" className="sr-only">Your city</label>
              <select
                id="hub-city"
                value={selectedCity}
                onChange={(e) => setSelectedCity(e.target.value)}
                className={`${heroControl} ${heroControlIdle}`}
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
                  className={`${heroControl} text-sm font-medium ${
                    audience === 'family' ? heroControlActive : heroControlIdle
                  }`}
                >
                  Families
                </button>
                <button
                  type="button"
                  aria-pressed={audience === 'couples'}
                  onClick={() => toggleAudience('couples')}
                  className={`${heroControl} text-sm font-medium ${
                    audience === 'couples' ? heroControlActive : heroControlIdle
                  }`}
                >
                  Couples
                </button>
              </div>

              <Button variant="accent" href={findHref}>
                Find a getaway
              </Button>
            </div>

            <p className="mt-6 font-index text-sm font-medium text-secondary-light">
              {destinationCount} {destinationCount === 1 ? 'destination' : 'destinations'} · 2–4 day trips
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
