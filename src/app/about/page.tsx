import { Metadata } from 'next';
import Link from 'next/link';
import { InfoPage } from '@/components/shared';
import { siteConfig } from '@/lib/config';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'About',
  description: 'LittleVacancy publishes 2–4 day trip guides for families and couples in North America.',
  path: '/about',
});

export default function AboutPage() {
  return (
    <InfoPage
      title="About LittleVacancy"
      description="Short trips, written down so you can actually take them."
    >
      <p>
        LittleVacancy is a guide to 2–4 day trips in North America, for families and for couples.
        A long weekend is the trip. The guides say how to get there, where to stay, and how to spend the days.
      </p>
      <p>
        The library is small on purpose. A destination appears on the site when it has a page, and the
        count on the homepage is that number. It is not a promise of places we have not written up.
      </p>
      <p>
        Guides are written by the LittleVacancy Team. When a detail changes, the guide should change with it.
        If you spot something off, <Link href="/contact">tell us</Link> at {siteConfig.email}.
      </p>
    </InfoPage>
  );
}
