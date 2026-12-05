import Link from 'next/link';

export function NewsletterSection() {
  return (
    <section className="section bg-primary">
      <div className="container mx-auto px-4 md:px-8">
        <div className="max-w-2xl mx-auto text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-accent/20 mb-6">
            <svg className="w-8 h-8 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
          </div>

          <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">
            New guides live on the site
          </h2>

          <p className="text-gray-300 text-lg mb-8">
            There is no email list. Browse the guides that are published, or tell us which city you want next.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/articles" className="btn btn-accent">
              Browse guides
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-6 py-3 rounded-lg font-semibold border-2 border-white text-white hover:bg-white hover:text-primary transition-colors"
            >
              Request a city
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
