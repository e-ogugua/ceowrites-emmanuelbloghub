import Link from 'next/link';
import Image from 'next/image';
import { postImages, defaultImage } from '@/lib/post-images';
import type { BlogPost } from '@/types/blog';

interface RelatedPostsProps {
  posts: BlogPost[];
}

export default function RelatedPosts({ posts }: RelatedPostsProps) {
  if (posts.length === 0) return null;

  return (
    <section className="max-w-6xl mx-auto mt-16">
      <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-8 text-center">
        You might also like
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {posts.map((relatedPost) => (
          <Link
            key={relatedPost.slug}
            href={`/blog/${relatedPost.slug}`}
            className="group bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-2"
          >
            <div className="relative overflow-hidden">
              <Image
                src={postImages[relatedPost.slug]?.image || defaultImage.image}
                alt={postImages[relatedPost.slug]?.alt || defaultImage.alt}
                width={400}
                height={225}
                className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>

            <div className="p-6">
              <div className="flex flex-wrap gap-2 mb-3">
                {relatedPost.categories.map((category) => (
                  <span
                    key={category}
                    className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200"
                  >
                    {category}
                  </span>
                ))}
              </div>

              <h3 className="text-xl font-bold mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors line-clamp-2">
                {relatedPost.title}
              </h3>

              <p className="text-gray-600 dark:text-gray-300 mb-3 line-clamp-2">
                {relatedPost.excerpt}
              </p>

              <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
                <time dateTime={relatedPost.date}>
                  {new Date(relatedPost.date).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'short',
                    day: 'numeric',
                  })}
                </time>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
