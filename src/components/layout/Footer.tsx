import Link from 'next/link';
import { cacheLife } from 'next/cache';
import { siteConfig, footerNavigation } from '@/lib/config';

async function getCurrentYear() {
  'use cache';
  cacheLife('max');
  return new Date().getFullYear();
}

export async function Footer() {
  const currentYear = await getCurrentYear();
  const socialLinks = [
    siteConfig.links.instagram && { href: siteConfig.links.instagram, label: 'Instagram' },
    siteConfig.links.pinterest && { href: siteConfig.links.pinterest, label: 'Pinterest' },
    siteConfig.links.facebook && { href: siteConfig.links.facebook, label: 'Facebook' },
  ].filter((link): link is { href: string; label: string } => Boolean(link));

  return (
    <footer className="bg-primary text-white">
      <div className="container mx-auto px-4 md:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          <div className="lg:col-span-1">
            <Link href="/" className="inline-block mb-4">
              <span className="font-display text-2xl font-medium text-secondary-light">
                Little<span className="text-accent-light">Vacancy</span>
              </span>
            </Link>
            <p className="text-gray-300 mb-6">
              {siteConfig.tagline}. Guides for families and couples planning a 2–4 day trip.
            </p>
            {socialLinks.length > 0 && (
              <ul className="flex gap-4">
                {socialLinks.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-300 hover:text-accent transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div>
            <h3 className="font-display font-semibold text-lg text-white mb-4">Explore</h3>
            <ul className="space-y-2">
              {footerNavigation.explore.map((item) => (
                <li key={item.label}>
                  <Link href={item.href} className="text-gray-300 hover:text-white transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display font-semibold text-lg text-white mb-4">Resources</h3>
            <ul className="space-y-2">
              {footerNavigation.resources.map((item) => (
                <li key={item.label}>
                  <Link href={item.href} className="text-gray-300 hover:text-white transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display font-semibold text-lg text-white mb-4">Company</h3>
            <ul className="space-y-2">
              {footerNavigation.company.map((item) => (
                <li key={item.label}>
                  <Link href={item.href} className="text-gray-300 hover:text-white transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container mx-auto px-4 md:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-400">
            <p>© {currentYear} {siteConfig.name}. All rights reserved.</p>
            <p>Made for weekend travelers</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
