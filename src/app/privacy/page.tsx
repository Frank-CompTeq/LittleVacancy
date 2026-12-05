import { Metadata } from 'next';
import { InfoPage } from '@/components/shared';
import { siteConfig } from '@/lib/config';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Privacy Policy',
  description: 'What LittleVacancy does, and does not, collect when you read the site.',
  path: '/privacy',
});

export default function PrivacyPage() {
  return (
    <InfoPage
      title="Privacy Policy"
      description="A short account of a site that does not ask you to sign up."
    >
      <p>
        LittleVacancy is a static travel guide. You can read it without an account.
      </p>
      <h2>Email</h2>
      <p>
        We do not run a mailing list, and the pages on this site do not ask for your email address.
        If you write to <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>, we receive that
        message the way any inbox does, and we use it to answer you or to correct a guide.
      </p>
      <h2>Analytics</h2>
      <p>
        If a deployment sets a Google Analytics measurement ID, Google may receive ordinary visit data
        such as the page you opened and a general location. That only happens when the ID is configured.
        We do not sell personal information.
      </p>
      <h2>Other sites</h2>
      <p>
        Guides link to hotels, parks, museums, and other websites. Those sites have their own privacy practices.
      </p>
      <h2>Questions</h2>
      <p>
        Email <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>.
      </p>
    </InfoPage>
  );
}
