import Link from 'next/link';

export function NewsletterSection() {
  return (
    <section className="section border-t border-secondary-dark/40">
      <div className="container mx-auto px-4 md:px-8">
        <div className="max-w-2xl">
          <h2 className="font-display text-4xl font-medium text-primary mb-4">
            New guides live on the site
          </h2>
          <p className="text-lg text-gray-700 mb-6">
            There is no email list. Browse the guides that are published, or tell us which city you want next.
          </p>
          <div className="flex flex-wrap gap-6">
            <Link href="/articles" className="text-accent hover:text-accent-dark">
              Browse guides
            </Link>
            <Link href="/contact" className="text-accent hover:text-accent-dark">
              Request a city
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
