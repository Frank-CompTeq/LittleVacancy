import { cacheLife } from 'next/cache';

/**
 * One full-bleed home photograph per season — not a carousel.
 *
 * The month is read inside a cached function so the homepage can stay
 * prerendered. `cacheLife('max')` keeps that choice until the next build.
 * Studio Blogues pushes content to main on Tuesdays and Thursdays, and
 * those pushes rebuild the Hostinger site, so the season switches on its own.
 *
 * The month is America/Toronto, matching the editorial calendar.
 *
 * Photographs are Unsplash images, the same source as the destination
 * photos, under the Unsplash License (https://unsplash.com/license).
 */

export type Season = 'winter' | 'spring' | 'summer' | 'fall';

export interface SeasonalHero {
  season: Season;
  /** Months this photograph is used, 1–12. */
  months: readonly number[];
  src: string;
  alt: string;
  photographer: string;
  photographerUrl: string;
  photoUrl: string;
  license: 'Unsplash License';
  licenseUrl: 'https://unsplash.com/license';
}

const unsplash = (id: string) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=2400&h=1400&q=80`;

export const seasonalHeroes: readonly SeasonalHero[] = [
  {
    season: 'winter',
    months: [12, 1, 2],
    src: unsplash('1510798831971-661eb04b3739'),
    alt: 'A snow-covered cabin with warm light beside a frozen lake and evergreens',
    photographer: 'Ian Keefe',
    photographerUrl: 'https://unsplash.com/@iankeefe',
    photoUrl: 'https://unsplash.com/photos/OgcJIKRnRC8',
    license: 'Unsplash License',
    licenseUrl: 'https://unsplash.com/license',
  },
  {
    season: 'spring',
    months: [3, 4, 5],
    src: unsplash('1490750967868-88aa4486c946'),
    alt: 'Orange poppies in bloom against a clear blue sky',
    photographer: 'Sergey Shmidt',
    photographerUrl: 'https://unsplash.com/@monstercritic',
    photoUrl: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946',
    license: 'Unsplash License',
    licenseUrl: 'https://unsplash.com/license',
  },
  {
    season: 'summer',
    months: [6, 7, 8],
    src: unsplash('1501785888041-af3ef285b470'),
    alt: 'A wooden rowboat on a turquoise alpine lake in summer',
    photographer: 'Pietro De Grandi',
    photographerUrl: 'https://unsplash.com/photos/T7K4aEPoGGk',
    photoUrl: 'https://unsplash.com/photos/T7K4aEPoGGk',
    license: 'Unsplash License',
    licenseUrl: 'https://unsplash.com/license',
  },
  {
    // Golden larches. The Unsplash photo page was not readable from this
    // environment, so the credit is the image URL plus the Unsplash License.
    season: 'fall',
    months: [9, 10, 11],
    src: unsplash('1508193638397-1c4234db14d8'),
    alt: 'Golden larch trees among a dark evergreen forest',
    photographer: 'Unsplash',
    photographerUrl: 'https://images.unsplash.com/photo-1508193638397-1c4234db14d8',
    photoUrl: 'https://images.unsplash.com/photo-1508193638397-1c4234db14d8',
    license: 'Unsplash License',
    licenseUrl: 'https://unsplash.com/license',
  },
];

export function monthInToronto(date: Date): number {
  return Number(
    new Intl.DateTimeFormat('en-CA', {
      timeZone: 'America/Toronto',
      month: 'numeric',
    }).format(date),
  );
}

export function seasonalHeroForMonth(month: number): SeasonalHero {
  const hero = seasonalHeroes.find((entry) => entry.months.includes(month));
  return hero ?? seasonalHeroes[0];
}

export async function getSeasonalHero(): Promise<SeasonalHero> {
  'use cache';
  cacheLife('max');
  return seasonalHeroForMonth(monthInToronto(new Date()));
}
