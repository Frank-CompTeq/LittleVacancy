import type { Metadata } from 'next';
import { siteConfig } from '@/lib/config';

/** Used when a slug does not match content, so the response is not indexed as the homepage. */
export const notFoundMetadata: Metadata = {
  title: 'Page not found',
  description: 'That address is not a page on LittleVacancy.',
  robots: {
    index: false,
    follow: false,
  },
};

type PageMetadataInput = {
  title: string;
  description: string;
  path: string;
  image?: string;
  imageAlt?: string;
  type?: 'website' | 'article';
  publishedTime?: string;
  modifiedTime?: string;
  authors?: string[];
  robots?: Metadata['robots'];
};

/**
 * Page metadata with a self-canonical. Relative paths are resolved with the
 * root layout's metadataBase, so each URL stays correct if the site host changes.
 * Passing openGraph or twitter here replaces the layout defaults for this page.
 */
export function buildPageMetadata({
  title,
  description,
  path,
  image,
  imageAlt,
  type = 'website',
  publishedTime,
  modifiedTime,
  authors,
  robots,
}: PageMetadataInput): Metadata {
  const shareTitle = `${title} | ${siteConfig.name}`;
  const imageUrl = image || siteConfig.ogImage;
  const alt = imageAlt || shareTitle;

  return {
    title,
    description,
    alternates: {
      canonical: path,
    },
    openGraph: {
      title: shareTitle,
      description,
      url: path,
      siteName: siteConfig.name,
      type,
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt,
        },
      ],
      ...(type === 'article'
        ? {
            publishedTime,
            modifiedTime: modifiedTime || publishedTime,
            authors,
          }
        : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title: shareTitle,
      description,
      images: [imageUrl],
    },
    ...(robots ? { robots } : {}),
  };
}
