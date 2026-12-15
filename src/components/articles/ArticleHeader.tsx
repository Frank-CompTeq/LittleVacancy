import Image from 'next/image';
import Link from 'next/link';
import { Article } from '@/types';

interface ArticleHeaderProps {
  article: Article;
}

export function ArticleHeader({ article }: ArticleHeaderProps) {
  const {
    title,
    featuredImage,
    featuredImageAlt,
    category,
    destination,
    duration,
    readTime,
    audience,
    publishedAt,
  } = article;

  const formattedDate = new Date(publishedAt).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const audienceLabel = audience === 'family' ? 'Family' : audience === 'couples' ? 'Couples' : 'Family and couples';

  return (
    <header className="relative bg-primary text-secondary-light">
      <div className="relative h-[46vh] min-h-[320px] md:h-[54vh]">
        <Image
          src={featuredImage}
          alt={featuredImageAlt}
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/35 to-transparent" />
        <div className="absolute inset-x-0 bottom-0">
          <div className="container mx-auto px-4 md:px-8 pb-8 md:pb-12">
            <h1 className="font-display max-w-4xl text-4xl md:text-5xl lg:text-6xl font-medium leading-[1.02] text-secondary-light">
              {title}
            </h1>
            <p className="font-index mt-4 text-xs text-secondary-light/90">
              <Link href={`/category/${category.slug}`} className="text-secondary-light hover:text-accent-light">{category.name}</Link>
              {' · '}
              <Link href={`/destination/${destination.slug}`} className="text-secondary-light hover:text-accent-light">{destination.name}</Link>
              {' · '}
              {audienceLabel}
              {' · '}
              {duration}
              {' · '}
              {formattedDate}
              {' · '}
              {readTime} min read
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}
