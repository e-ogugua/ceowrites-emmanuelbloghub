import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Calendar, Clock, ArrowLeft, User, Twitter, Linkedin, Facebook } from 'lucide-react';
import { getPostBySlug, getRelatedPosts } from '@/lib/api';
import { authorImage, postImages, defaultImage } from '@/lib/post-images';
import dynamic from 'next/dynamic';
import { postPath, SITE_ORIGIN } from '@/lib/editorial-routing';

// Lazy load BlogPostContent to reduce initial bundle cost
const BlogPostContent = dynamic(() => import('@/components/blog/BlogPostContent'), {
  loading: () => <div className="animate-pulse bg-gray-200 dark:bg-gray-700 h-96 rounded-lg"></div>
});

// Lazy load related posts section to reduce initial bundle cost
const RelatedPosts = dynamic(() => import('@/components/blog/RelatedPosts'), {
  loading: () => null
});

// Developed by CEO – Chukwuka Emmanuel Ogugua for EmmanuelOS

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) return { title: 'Post Not Found', robots: { index: false, follow: false } };
  const canonical = postPath(post.slug);
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: 'article',
      url: canonical,
      siteName: 'CEO Writes',
      images: [
        {
          url: postImages[post.slug]?.image || defaultImage.image,
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.excerpt,
      images: [postImages[post.slug]?.image || defaultImage.image],
    },
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) notFound();

  const relatedPosts = await getRelatedPosts(post, 3);
  const formattedDate = new Date(post.date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
  const shareUrl = `${SITE_ORIGIN}${postPath(post.slug)}`;
  const shareTitle = post.title;

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": post.title,
    "description": post.excerpt,
    "author": {
      "@type": "Person",
      "name": "Emmanuel Ogugua",
      "url": `${SITE_ORIGIN}/about`
    },
    "publisher": {
      "@type": "Organization",
      "name": "CEO Writes",
      "logo": {
        "@type": "ImageObject",
        "url": `${SITE_ORIGIN}/logo.svg`
      }
    },
    "datePublished": post.date,
    "dateModified": post.date,
    "image": postImages[post.slug]?.image || defaultImage.image,
    "url": shareUrl,
    "keywords": post.categories.join(", "),
    "articleSection": post.categories[0],
    "wordCount": post.content.split(' ').length,
    "timeRequired": `PT${post.readingTime.replace(' min read', '')}M`,
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": shareUrl
    }
  };

  return (
    <div className="min-h-screen">
      {/* Structured Data for SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData),
        }}
      />

      {/* Reading Progress Bar */}
      <div className="fixed top-0 left-0 w-full h-1 bg-gray-200 dark:bg-gray-700 z-50">
        <div className="h-full bg-blue-600 transition-all duration-150 ease-out" style={{ width: '0%' }} />
      </div>

      <div className="container mx-auto px-4 py-8 mt-16">
        {/* Back Navigation */}
        <div className="mb-8">
          <Link
            href="/blog"
            className="inline-flex items-center py-3 -my-3 text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 font-medium group transition-colors duration-200"
          >
            <ArrowLeft className="h-4 w-4 mr-2 transition-transform group-hover:-translate-x-1" />
            Back to Blog
          </Link>
        </div>

        {/* Article Header */}
        <header className="max-w-4xl mx-auto mb-12">
          {/* Categories */}
          <div className="flex flex-wrap gap-2 mb-6">
            {post.categories.map((category) => (
              <Link
                key={category}
                href={`/blog?category=${encodeURIComponent(category)}`}
                className="inline-flex items-center px-4 py-2 rounded-full text-sm font-medium bg-blue-100 text-blue-800 hover:bg-blue-200 dark:bg-blue-900 dark:text-blue-200 dark:hover:bg-blue-800 transition-colors duration-200"
              >
                {category}
              </Link>
            ))}
          </div>

          {/* Title */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white mb-6 leading-tight">
            {post.title}
          </h1>

          {/* Excerpt */}
          <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-8 leading-relaxed">
            {post.excerpt}
          </p>

          {/* Author and Meta Info */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 py-6 border-t border-b border-gray-200 dark:border-gray-700">
            <div className="flex items-center gap-4">
              <div className="relative">
                <Image
                  src={authorImage.image}
                  alt={authorImage.alt}
                  width={56}
                  height={56}
                  className="h-14 w-14 rounded-full object-cover ring-2 ring-gray-200 dark:ring-gray-600"
                  priority
                />
                <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white dark:border-gray-900" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <User className="h-4 w-4 text-gray-500 dark:text-gray-400" />
                  <span className="font-semibold text-gray-900 dark:text-white">Emmanuel Ogugua</span>
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                  Founder & CEO • Tech Entrepreneur • Strategic Advisor
                </p>
              </div>
            </div>

            <div className="flex items-center gap-6 text-sm text-gray-500 dark:text-gray-400">
              <div className="flex items-center gap-1">
                <Calendar className="h-4 w-4" />
                <time dateTime={post.date}>{formattedDate}</time>
              </div>
              <div className="flex items-center gap-1">
                <Clock className="h-4 w-4" />
                <span>{post.readingTime}</span>
              </div>
            </div>

            {/* Social Share */}
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300 mr-2">Share:</span>
              <a
                href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(shareTitle)}&url=${encodeURIComponent(shareUrl)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 text-gray-600 hover:text-blue-600 dark:text-gray-400 dark:hover:text-blue-400 transition-colors"
                aria-label="Share on Twitter"
              >
                <Twitter className="h-4 w-4" />
              </a>
              <a
                href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 text-gray-600 hover:text-blue-700 dark:text-gray-400 dark:hover:text-blue-500 transition-colors"
                aria-label="Share on LinkedIn"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 text-gray-600 hover:text-blue-800 dark:text-gray-400 dark:hover:text-blue-600 transition-colors"
                aria-label="Share on Facebook"
              >
                <Facebook className="h-4 w-4" />
              </a>
            </div>
          </div>
        </header>

        {/* Featured Image */}
        <div className="max-w-5xl mx-auto mb-12 rounded-2xl overflow-hidden shadow-xl">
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

        {/* Article Content */}
        <article className="max-w-4xl mx-auto">
          <BlogPostContent
            content={post.content}
            title={shareTitle}
            shareUrl={shareUrl}
          />
        </article>

        {/* Related Posts */}
        <RelatedPosts posts={relatedPosts} />
      </div>
    </div>
  );
}
