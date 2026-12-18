import Image from 'next/image';
import Link from 'next/link';
import { Article } from '@/types';

interface ArticleCardProps {
  article: Article;
  variant?: 'default' | 'featured' | 'horizontal';
}

export function ArticleCard({ article, variant = 'default' }: ArticleCardProps) {
  const { slug, title, featuredImage, featuredImageAlt, duration, readTime } = article;
  const tall = variant === 'featured';

  return (
    <Link href={`/${slug}`} className="group block h-full min-w-0">
      <figure className="plate h-full min-w-0 border border-secondary-dark/40">
        <div className={`relative w-full max-w-full overflow-hidden bg-primary ${tall ? 'aspect-[4/5] md:aspect-[4/3]' : 'aspect-[16/10]'}`}>
          <Image
            src={featuredImage}
            alt={featuredImageAlt}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            sizes={tall ? '(max-width: 1024px) 100vw, 50vw' : '(max-width: 768px) 100vw, 33vw'}
            priority={tall}
          />
        </div>
        <figcaption className="px-4 py-4">
          <h3 className="font-display text-2xl font-medium text-primary group-hover:text-accent">
            {title}
          </h3>
          <p className="font-index mt-2 text-xs text-gray-700">
            {duration} · {readTime} min read
          </p>
        </figcaption>
      </figure>
    </Link>
  );
}
