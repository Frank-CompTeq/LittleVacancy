import { Metadata } from 'next';
import { InfoPage } from '@/components/shared';
import { siteConfig } from '@/lib/config';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Terms of Service',
  description: 'How to use LittleVacancy guides, and what they are not.',
  path: '/terms',
});

export default function TermsPage() {
  return (
    <InfoPage
      title="Terms of Service"
      description="Guides for planning a short trip, not a substitute for checking the details yourself."
    >
      <p>
        The guides are general trip planning. Hours, admission prices, road conditions, and business names
        change. Check the details before you travel.
      </p>
      <p>
        You are welcome to link to any page. Please do not copy a full guide onto another site.
      </p>
      <p>
        Destination names, hotel names, and attraction names belong to their owners. LittleVacancy is not
        those businesses, and a mention is not an endorsement or a paid placement unless a guide says so.
      </p>
      <p>
        The LittleVacancy name, logo, and original guide text belong to LittleVacancy.
      </p>
      <p>
        Questions about these terms: <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>.
      </p>
    </InfoPage>
  );
}
