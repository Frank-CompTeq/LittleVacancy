// ============================================
// Site Configuration
// ============================================

import { SiteConfig } from '@/types';

export const siteConfig: SiteConfig = {
  name: 'LittleVacancy',
  tagline: 'Short Getaways in North America',
  description: 'Discover perfect weekend getaways and short trips across North America. Expert guides for families and couples seeking memorable 2-4 day escapes.',
  url: 'https://littlevacancy.com',
  ogImage: '/og-image.jpg',
  email: 'hello@littlevacancy.com',
  links: {},
};

export function getSiteUrl(): string {
  const configured = process.env.NEXT_PUBLIC_SITE_URL || siteConfig.url;
  return configured.replace(/\/$/, '');
}

export const footerNavigation = {
  explore: [
    { label: 'All Destinations', href: '/destinations' },
    { label: 'All Guides', href: '/articles' },
    { label: 'Family Trips', href: '/for/family' },
    { label: 'Couples Retreats', href: '/for/couples' },
  ],
  resources: [
    { label: 'Browse Categories', href: '/categories' },
    { label: 'From Your City', href: '/from' },
    { label: 'Search Guides', href: '/search' },
    { label: 'Newsletter', href: '/newsletter' },
  ],
  company: [
    { label: 'About Us', href: '/about' },
    { label: 'Contact', href: '/contact' },
    { label: 'Privacy Policy', href: '/privacy' },
    { label: 'Terms of Service', href: '/terms' },
  ],
};
