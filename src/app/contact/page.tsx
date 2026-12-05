import { Metadata } from 'next';
import { InfoPage } from '@/components/shared';
import { siteConfig } from '@/lib/config';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Contact',
  description: 'Email LittleVacancy with a correction or a destination request.',
  path: '/contact',
});

export default function ContactPage() {
  return (
    <InfoPage
      title="Contact"
      description="Corrections and destination requests go to one inbox."
    >
      <p>
        Email <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>.
      </p>
      <p>A useful note usually includes one of these:</p>
      <ul>
        <li>A correction, such as a closed restaurant, a wrong drive time, or a price that moved</li>
        <li>A destination you want covered, and whether the trip is for a family or a couple</li>
        <li>A departure city you want added</li>
      </ul>
      <p>
        There is no contact form. This site does not store messages. Email is the whole path.
      </p>
    </InfoPage>
  );
}
