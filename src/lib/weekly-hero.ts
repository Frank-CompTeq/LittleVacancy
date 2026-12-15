import {
  monthInToronto,
  seasonalHeroForMonth,
  type Season,
  type SeasonalHero,
} from './seasonal-hero';

/**
 * One home photograph per ISO week. The pool is recent articles whose
 * topic fits the current season; the week number picks one of them.
 * The same week always picks the same article while the pool is unchanged.
 * When nothing fits, the seasonal stock photograph is used.
 */

/** Articles older than this are left out of the weekly pool. */
export const RECENT_ARTICLE_DAYS = 400;

/** A guide needs more than one incidental seasonal word to lead the hero. */
const MIN_SEASON_SCORE = 10;

const SEASON_TERMS: Record<Season, readonly string[]> = {
  winter: [
    'winter',
    'snow',
    'snowy',
    'christmas',
    'xmas',
    'holiday lights',
    'holiday',
    'hanukkah',
    'new year',
    'ski',
    'skiing',
    'cozy',
    'cabin',
    'mlk',
  ],
  spring: ['spring', 'blossom', 'bloom', 'wildflower', 'easter'],
  summer: ['summer', 'beach', 'lake', 'cottage', 'swimming'],
  fall: ['fall', 'autumn', 'foliage', 'harvest', 'halloween', 'thanksgiving', 'pumpkin'],
};

export interface HeroArticleCandidate {
  slug: string;
  title: string;
  featuredImage: string;
  featuredImageAlt: string;
  publishedAt: string;
  tags: readonly string[];
  category?: string;
  excerpt?: string;
  season?: Season;
}

export interface HomeHero {
  src: string;
  alt: string;
  season: Season;
  isoYear: number;
  week: number;
  source: 'article' | 'season';
  article?: {
    slug: string;
    title: string;
    href: string;
  };
  reason: string;
}

interface ScoredArticle {
  article: HeroArticleCandidate;
  score: number;
}

export function torontoYmd(date: Date): { year: number; month: number; day: number } {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'America/Toronto',
    year: 'numeric',
    month: 'numeric',
    day: 'numeric',
  }).formatToParts(date);
  const value = (type: Intl.DateTimeFormatPartTypes) =>
    Number(parts.find((part) => part.type === type)?.value);
  return { year: value('year'), month: value('month'), day: value('day') };
}

/** ISO week for a Toronto calendar date. Week 1 contains the first Thursday. */
export function isoWeekInToronto(date: Date): { year: number; week: number } {
  const { year, month, day } = torontoYmd(date);
  const utc = new Date(Date.UTC(year, month - 1, day));
  const weekday = utc.getUTCDay() || 7;
  utc.setUTCDate(utc.getUTCDate() + 4 - weekday);
  const isoYear = utc.getUTCFullYear();
  const yearStart = new Date(Date.UTC(isoYear, 0, 1));
  const week = Math.ceil(((utc.getTime() - yearStart.getTime()) / 86400000 + 1) / 7);
  return { year: isoYear, week };
}

function daysBetween(laterYmd: string, earlierYmd: string): number {
  const later = Date.parse(`${laterYmd}T00:00:00Z`);
  const earlier = Date.parse(`${earlierYmd}T00:00:00Z`);
  return Math.round((later - earlier) / 86400000);
}

function haystack(article: HeroArticleCandidate): string {
  return [article.title, article.excerpt, article.featuredImageAlt, article.category, ...article.tags]
    .filter(Boolean)
    .join(' ')
    .toLowerCase();
}

function termHits(text: string, terms: readonly string[]): string[] {
  return terms.filter((term) => text.includes(term));
}

function imageConflictsWithSeason(article: HeroArticleCandidate, season: Season): boolean {
  const alt = article.featuredImageAlt.toLowerCase();
  if (termHits(alt, SEASON_TERMS[season]).length > 0) return false;
  return (Object.keys(SEASON_TERMS) as Season[]).some(
    (name) => name !== season && termHits(alt, SEASON_TERMS[name]).length > 0,
  );
}

export function scoreArticleForSeason(article: HeroArticleCandidate, season: Season): number {
  if (article.season && article.season !== season) return -100;
  if (article.season === season) return 20;

  const text = haystack(article);
  const currentHits = termHits(text, SEASON_TERMS[season]);
  const otherHits = (Object.keys(SEASON_TERMS) as Season[])
    .filter((name) => name !== season)
    .flatMap((name) => termHits(text, SEASON_TERMS[name]));

  const publishedMonth = Number(article.publishedAt.slice(5, 7));
  const publishedSeason = seasonalHeroForMonth(publishedMonth).season;
  const datePoints = publishedSeason === season ? 2 : 0;

  if (currentHits.length === 0 && otherHits.length === 0) {
    return datePoints;
  }

  return currentHits.length * 5 - otherHits.length * 3 + datePoints;
}

function heroImageSrc(url: string): string {
  try {
    const parsed = new URL(url);
    if (parsed.hostname !== 'images.unsplash.com') return url;
    const width = Number(parsed.searchParams.get('w'));
    const height = Number(parsed.searchParams.get('h'));
    if (!width || width >= 2000) return url;
    const scale = 2400 / width;
    parsed.searchParams.set('w', '2400');
    if (height) parsed.searchParams.set('h', String(Math.round(height * scale)));
    return parsed.toString();
  } catch {
    return url;
  }
}

function stockHero(stock: SeasonalHero, isoYear: number, week: number, reason: string): HomeHero {
  return {
    src: stock.src,
    alt: stock.alt,
    season: stock.season,
    isoYear,
    week,
    source: 'season',
    reason,
  };
}

export function pickWeeklyHero(articles: readonly HeroArticleCandidate[], date: Date): HomeHero {
  const { year: isoYear, week } = isoWeekInToronto(date);
  const month = monthInToronto(date);
  const season = seasonalHeroForMonth(month).season;
  const stock = seasonalHeroForMonth(month);
  const today = torontoYmd(date);
  const todayYmd = `${today.year}-${String(today.month).padStart(2, '0')}-${String(today.day).padStart(2, '0')}`;

  const fitting: ScoredArticle[] = [];
  const unclear: ScoredArticle[] = [];
  for (const article of articles) {
    if (!article.featuredImage || !article.publishedAt) continue;
    if (article.publishedAt > todayYmd) continue;
    if (daysBetween(todayYmd, article.publishedAt) > RECENT_ARTICLE_DAYS) continue;
    if (imageConflictsWithSeason(article, season)) continue;
    const score = scoreArticleForSeason(article, season);
    if (score < 0) continue;
    if (score >= MIN_SEASON_SCORE) fitting.push({ article, score });
    else unclear.push({ article, score });
  }

  const scored = fitting.length > 0 ? fitting : unclear;

  if (scored.length === 0) {
    return stockHero(
      stock,
      isoYear,
      week,
      `No article from the last ${RECENT_ARTICLE_DAYS} days fits ${season}, so the ${season} stock photograph is used.`,
    );
  }

  scored.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    if (a.article.publishedAt !== b.article.publishedAt) {
      return a.article.publishedAt < b.article.publishedAt ? 1 : -1;
    }
    return a.article.slug.localeCompare(b.article.slug);
  });

  const slot = isoYear * 53 + week;
  const picked = scored[slot % scored.length];
  const matched = termHits(haystack(picked.article), SEASON_TERMS[season]);

  return {
    src: heroImageSrc(picked.article.featuredImage),
    alt: picked.article.featuredImageAlt || picked.article.title,
    season,
    isoYear,
    week,
    source: 'article',
    article: {
      slug: picked.article.slug,
      title: picked.article.title,
      href: `/${picked.article.slug}`,
    },
    reason: [
      `ISO week ${week} of ${isoYear} picks index ${slot % scored.length} of ${scored.length} ${season} articles.`,
      fitting.length === 0 ? 'No strong seasonal match, so the newest unclear guides are used.' : '',
      `${picked.article.title} (${picked.article.publishedAt})`,
      matched.length > 0 ? `season words: ${matched.join(', ')}` : 'published in this season',
      `score ${picked.score}.`,
    ].filter(Boolean).join(' '),
  };
}
