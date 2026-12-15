import Link from 'next/link';
import { getAllCategories } from '@/lib/content';

export function CategoriesSection() {
  const categories = getAllCategories();

  return (
    <section className="section">
      <div className="container mx-auto px-4 md:px-8">
        <h2 className="font-display text-4xl md:text-5xl font-medium text-primary mb-8">
          What kind of escape?
        </h2>
        <ul className="border-t border-secondary-dark/50">
          {categories.map((category) => (
            <li key={category.slug} className="border-b border-secondary-dark/50">
              <Link href={`/category/${category.slug}`} className="group flex flex-col gap-1 py-5 md:flex-row md:items-baseline md:justify-between">
                <span className="font-display text-2xl md:text-3xl text-primary group-hover:text-accent">
                  {category.name}
                </span>
                <span className="max-w-md text-gray-700 md:text-right">
                  {category.description}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
