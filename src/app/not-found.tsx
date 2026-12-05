import type { Metadata } from 'next';
import Link from 'next/link';
import { PageHeader } from '@/components/shared';
import { notFoundMetadata } from '@/lib/seo';

export const metadata: Metadata = notFoundMetadata;

export default function NotFound() {
  return (
    <>
      <PageHeader
        title="Page not found"
        description="That address is not a page on LittleVacancy."
      />
      <section className="section">
        <div className="container mx-auto px-4 md:px-8 flex flex-wrap gap-4">
          <Link href="/" className="btn btn-accent">Back to the homepage</Link>
          <Link href="/articles" className="btn btn-outline">Browse guides</Link>
        </div>
      </section>
    </>
  );
}
