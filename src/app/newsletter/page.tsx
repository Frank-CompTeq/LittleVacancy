import { Metadata } from 'next';
import Link from 'next/link';
import { InfoPage } from '@/components/shared';
import { siteConfig } from '@/lib/config';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Newsletter',
  description: 'LittleVacancy does not run an email newsletter. New guides are published on the site.',
  path: '/newsletter',
});

export default function NewsletterPage() {
  return (
    <InfoPage
      title="Newsletter"
      description="There is no mailing list. New guides show up on the site."
    >
      <p>
        LittleVacancy does not send an email newsletter, and the site does not collect addresses for one.
      </p>
      <p>
        When a guide is published, it appears on the <Link href="/">homepage</Link> and on the{' '}
        <Link href="/articles">guides page</Link>. That is the list.
      </p>
      <p>
        If you want a place covered, email <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a> and
        say which city, and whether the trip is for a family or a couple.
      </p>
    </InfoPage>
  );
}
