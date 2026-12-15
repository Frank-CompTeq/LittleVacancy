import { Metadata } from 'next';
import Link from 'next/link';
import { PageHeader } from '@/components/shared';
import { getAllCategories } from '@/lib/content';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Browse by Category',
  description: 'Weekend getaways, long weekends, family escapes, couples retreats, and road trips.',
  path: '/categories',
});

export default function CategoriesPage() {
  const categories = getAllCategories();

  return (
    <>
      <PageHeader
        title="Browse by Category"
        description="Find a getaway by the kind of trip you want, from a two-day reset to a longer weekend."
        badge="Explore"
      />

      <section className="section">
        <div className="container mx-auto px-4 md:px-8">
          <ul className="border-t border-secondary-dark/50">
            {categories.map((category) => (
              <li key={category.slug} className="border-b border-secondary-dark/50">
                <Link href={`/category/${category.slug}`} className="group flex flex-col gap-1 py-5 md:flex-row md:items-baseline md:justify-between">
                  <h2 className="font-display text-3xl font-medium text-primary group-hover:text-accent">
                    {category.name}
                  </h2>
                  <p className="max-w-md text-gray-700 md:text-right">{category.description}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
