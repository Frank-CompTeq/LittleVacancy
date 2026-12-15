import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import Link from 'next/link';
import { ArticleHeader, ShareButtons } from '@/components/articles';
import { ArticleJsonLd, TravelGuideJsonLd, FAQJsonLd, BreadcrumbJsonLd } from '@/components/seo';
import { getAllArticles, getArticleBySlug } from '@/lib/content';
import { getSiteUrl } from '@/lib/config';
import { buildPageMetadata, notFoundMetadata } from '@/lib/seo';
import { MDXContent } from '@/components/mdx';

// Generate static params for all articles
export async function generateStaticParams() {
  const articles = getAllArticles();
  return articles.map((article) => ({
    slug: article.slug,
  }));
}

// Generate metadata for each article
export async function generateMetadata({
  params
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    return notFoundMetadata;
  }

  return buildPageMetadata({
    title: article.metaTitle,
    description: article.metaDescription,
    path: `/${article.slug}`,
    image: article.featuredImage,
    imageAlt: article.featuredImageAlt,
    type: 'article',
    publishedTime: article.publishedAt,
    modifiedTime: article.updatedAt || article.publishedAt,
    authors: [article.author.name],
  });
}

export default async function ArticlePage({
  params
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  const articleUrl = `${getSiteUrl()}/${article.slug}`;

  // Breadcrumb items for JSON-LD
  const breadcrumbs = [
    { name: 'Home', url: '/' },
    { name: article.category.name, url: `/category/${article.category.slug}` },
    { name: article.destination.name, url: `/destination/${article.destination.slug}` },
    { name: article.title, url: `/${article.slug}` },
  ];

  return (
    <>
      {/* JSON-LD Structured Data */}
      <ArticleJsonLd article={article} />
      <TravelGuideJsonLd article={article} />
      <BreadcrumbJsonLd items={breadcrumbs} />
      {article.faqs && article.faqs.length > 0 && <FAQJsonLd faqs={article.faqs} />}

      <article>
        {/* Article Header with Hero Image */}
        <ArticleHeader article={article} />

        {/* Article Content */}
        <div className="container mx-auto px-4 md:px-8 py-12 md:py-16">
          <div className="grid lg:grid-cols-[minmax(0,16rem)_minmax(0,65ch)] gap-10 lg:gap-16 max-w-5xl">
            <aside className="lg:pt-2">
              <p className="font-display text-lg italic text-primary">{article.excerpt}</p>
              <p className="mt-6">
                <Link href={`/destination/${article.destination.slug}`} className="text-accent">
                  More from {article.destination.name}
                </Link>
              </p>
            </aside>
            <div>
              <div className="mb-8 pb-6 border-b border-secondary-dark/40">
                <ShareButtons title={article.title} url={articleUrl} />
              </div>

              {/* Article Body - MDX Content */}
              <div className="prose">
                <MDXContent content={article.content} />
              </div>

              {/* FAQs Section */}
              {article.faqs && article.faqs.length > 0 && (
                <section className="mt-12 pt-8 border-t border-gray-200">
                  <h2 className="font-display text-2xl font-bold text-primary mb-6">
                    Frequently Asked Questions
                  </h2>
                  <div className="space-y-6">
                    {article.faqs.map((faq, index) => (
                      <div key={index}>
                        <h3 className="font-semibold text-primary mb-2">{faq.question}</h3>
                        <p className="text-gray-600">{faq.answer}</p>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* Author Box */}
              <div className="mt-14 border-t border-secondary-dark/40 pt-6">
                <p className="font-display text-xl text-primary">{article.author.name}</p>
                {article.author.bio && (
                  <p className="mt-2 text-gray-700">{article.author.bio}</p>
                )}
              </div>
            </div>
          </div>
        </div>
      </article>
    </>
  );
}
