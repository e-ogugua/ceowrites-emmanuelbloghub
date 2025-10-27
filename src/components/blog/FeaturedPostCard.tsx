import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { PenSquare } from 'lucide-react';
import { postImages, defaultImage } from '@/lib/post-images';
import type { BlogPost } from '@/types/blog';

// Dynamic image component for optimized loading
const DynamicBlogImage = ({ post, width, height, className }: {
  post: BlogPost;
  width: number;
  height: number;
  className?: string;
}) => {
  const sizes = "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw";

  return (
    <Image
      src={postImages[post.slug]?.image || defaultImage.image}
      alt={postImages[post.slug]?.alt || defaultImage.alt}
      width={width}
      height={height}
      className={className}
      sizes={sizes}
      placeholder="blur"
      blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAhEAACAQMDBQAAAAAAAAAAAAABAgMABAUGIWGRkqGx0f/EABUBAQEAAAAAAAAAAAAAAAAAAAMF/8QAGhEAAgIDAAAAAAAAAAAAAAAAAAECEgMRkf/aAAwDAQACEQMRAD8AltJagyeH0AthI5xdrLcNM91BF5pX2HaH9bcfaSXWGaRmknyJckliyjqTzSlT54b6bk+h0R//2Q=="
    />
  );
};

// Memoized featured post card for performance optimization
// Featured posts change infrequently, making memoization beneficial
export const FeaturedPostCard = React.memo(({ post }: { post: BlogPost }) => (
  <article className="group bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-200 hover:animate-hover-lift">
    <div className="relative overflow-hidden">
      <Link href={`/blog/${post.slug}`} className="block">
        {/* Dynamic image loading for better performance */}
        <DynamicBlogImage
          post={post}
          width={600}
          height={400}
          className="w-full h-48 object-cover transition-transform duration-200 group-hover:scale-105"
        />
      </Link>
      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
    </div>

    <div className="p-6">
      <div className="flex flex-wrap gap-2 mb-3">
        {post.categories.map((category) => (
          <span
            key={category}
            className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200"
          >
            {category}
          </span>
        ))}
      </div>

      <h3 className="text-xl font-bold mb-3 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-200 line-clamp-2">
        <Link href={`/blog/${post.slug}`}>
          {post.title}
        </Link>
      </h3>

      <p className="text-gray-600 dark:text-gray-300 mb-4 line-clamp-3 leading-relaxed">
        {post.excerpt}
      </p>

      <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400">
        <time dateTime={post.date}>
          {new Date(post.date).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
          })}
        </time>
        <span className="flex items-center">
          <PenSquare className="w-4 h-4 mr-1" />
          {post.readingTime}
        </span>
      </div>
    </div>
  </article>
));

FeaturedPostCard.displayName = 'FeaturedPostCard';
