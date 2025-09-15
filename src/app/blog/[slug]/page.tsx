import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Calendar, Clock, ArrowLeft } from 'lucide-react';
import { getPostBySlug, getRelatedPosts } from '@/lib/api';
import { authorImage, postImages, defaultImage } from '@/lib/post-images';

type Params = {
  params: {
    slug: string;
  };
};

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const post = await getPostBySlug(params.slug);
  if (!post) return { title: 'Post Not Found' };
  return {
    title: `${post.title} | CEO Writes`,
    description: post.excerpt,
  };
}

export default async function BlogPostPage({ params }: Params) {
  const post = await getPostBySlug(params.slug);
  if (!post) notFound();
  
  const relatedPosts = await getRelatedPosts(post, 3);
  const formattedDate = new Date(post.date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <div className="container mx-auto px-4 py-8 mt-16">
      <div className="mb-8">
        <Link href="/blog" className="inline-flex items-center text-indigo-600 hover:text-indigo-800 dark:text-indigo-400 dark:hover:text-indigo-300">
          <ArrowLeft className="h-4 w-4 mr-1" />
          Back to Blog
        </Link>
      </div>
      
      <header className="mb-8">
        <div className="flex flex-wrap gap-2 mb-4">
          {post.categories.map((category) => (
            <Link 
              key={category} 
              href={`/blog?category=${encodeURIComponent(category)}`}
              className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-indigo-100 text-indigo-800 hover:bg-indigo-200 dark:bg-indigo-900 dark:text-indigo-100 dark:hover:bg-indigo-800"
            >
              {category}
            </Link>
          ))}
        </div>
        
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
          {post.title}
        </h1>
        
        <div className="flex flex-wrap items-center text-sm text-gray-500 dark:text-gray-400 gap-4 mt-6">
          <div className="flex items-center">
            <div className="h-8 w-8 rounded-full bg-gray-200 dark:bg-gray-700 mr-2 overflow-hidden">
              <Image
                src={authorImage.image}
                alt={authorImage.alt}
                width={32}
                height={32}
                className="h-full w-full object-cover"
                priority
              />
            </div>
            <span>Emmanuel Ogugua</span>
          </div>
          <div className="flex items-center">
            <Calendar className="h-4 w-4 mr-1" />
            <time dateTime={post.date}>{formattedDate}</time>
          </div>
          <div className="flex items-center">
            <Clock className="h-4 w-4 mr-1" />
            <span>{post.readingTime}</span>
          </div>
        </div>
      </header>
      
      <div className="mb-8 rounded-lg overflow-hidden shadow-lg">
        <Image
          src={postImages[post.slug]?.image || defaultImage.image}
          alt={postImages[post.slug]?.alt || defaultImage.alt}
          width={1200}
          height={630}
          className="w-full h-auto object-cover"
          priority
          sizes="(max-width: 768px) 100vw, 80vw"
        />
      </div>
      
      <article className="prose dark:prose-invert prose-lg max-w-none mb-12">
        <div dangerouslySetInnerHTML={{ __html: post.content }} />
      </article>
      
      {relatedPosts.length > 0 && (
        <div className="mt-12">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
            You might also like
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {relatedPosts.map((relatedPost) => (
              <Link 
                key={relatedPost.slug} 
                href={`/blog/${relatedPost.slug}`}
                className="block group"
              >
                <div className="overflow-hidden rounded-lg mb-3">
                  <Image
                    src={relatedPost.image}
                    alt={relatedPost.imageAlt}
                    width={400}
                    height={225}
                    className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                  {relatedPost.title}
                </h3>
                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                  {new Date(relatedPost.date).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'short',
                    day: 'numeric',
                  })}
                </p>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
