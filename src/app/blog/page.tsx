import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Search, Calendar, Clock } from 'lucide-react';
import { getAllPosts, getAllCategories } from '@/lib/api';
import { Metadata } from 'next';
import { postImages, defaultImage } from '@/lib/post-images';

export const metadata: Metadata = {
  title: 'Blog | CEO Writes',
  description: 'Thoughts and insights on business, technology, faith, and personal growth',
};

export default async function BlogPage({
  searchParams,
}: {
  searchParams: { [key: string]: string | string[] | undefined };
}) {
  const allPosts = await getAllPosts();
  const categories = await getAllCategories();
  
  // Get search and filter params
  const searchQuery = searchParams.q as string || '';
  const categoryFilter = searchParams.category as string || '';
  
  // Filter posts based on search query and category
  const filteredPosts = allPosts.filter(post => {
    const matchesSearch = searchQuery 
      ? post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.content.toLowerCase().includes(searchQuery.toLowerCase())
      : true;
      
    const matchesCategory = categoryFilter 
      ? post.categories.includes(categoryFilter as any)
      : true;
      
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="container mx-auto px-4 py-8 mt-16">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4 text-gray-900 dark:text-white">Blog</h1>
        <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
          Thoughts, stories, and ideas on business, technology, faith, and personal growth.
        </p>
      </div>
      
      {/* Search and Filter */}
      <div className="mb-12">
        <div className="flex flex-col md:flex-row gap-4 justify-between items-start md:items-end mb-8">
          <div className="relative w-full md:w-1/2">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              name="search"
              id="search"
              className="block w-full pl-10 pr-3 py-2 border border-gray-300 dark:border-gray-600 dark:bg-gray-800 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
              placeholder="Search articles..."
              defaultValue={searchQuery}
            />
          </div>
          
          <div className="w-full md:w-auto">
            <label htmlFor="category" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Filter by category
            </label>
            <select
              id="category"
              name="category"
              className="mt-1 block w-full pl-3 pr-10 py-2 text-base border border-gray-300 dark:border-gray-600 dark:bg-gray-800 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md"
              defaultValue={categoryFilter}
            >
              <option value="">All Categories</option>
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>
        </div>
        
        {/* Active filters */}
        {(searchQuery || categoryFilter) && (
          <div className="flex items-center flex-wrap gap-2 mb-6">
            <span className="text-sm text-gray-700 dark:text-gray-300">Active filters:</span>
            {searchQuery && (
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-100 text-indigo-800 dark:bg-indigo-900 dark:text-indigo-100">
                Search: {searchQuery}
                <Link 
                  href={{ 
                    pathname: '/blog',
                    query: { ...(categoryFilter && { category: categoryFilter }) }
                  }}
                  className="ml-1.5 inline-flex text-indigo-400 hover:text-indigo-500"
                >
                  <span className="sr-only">Remove search filter</span>
                  <svg className="h-2 w-2" stroke="currentColor" fill="none" viewBox="0 0 8 8">
                    <path strokeLinecap="round" strokeWidth="1.5" d="M1 1l6 6m0-6L1 7" />
                  </svg>
                </Link>
              </span>
            )}
            {categoryFilter && (
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-100 text-indigo-800 dark:bg-indigo-900 dark:text-indigo-100">
                Category: {categoryFilter}
                <Link 
                  href={{ 
                    pathname: '/blog',
                    query: { ...(searchQuery && { q: searchQuery }) }
                  }}
                  className="ml-1.5 inline-flex text-indigo-400 hover:text-indigo-500"
                >
                  <span className="sr-only">Remove category filter</span>
                  <svg className="h-2 w-2" stroke="currentColor" fill="none" viewBox="0 0 8 8">
                    <path strokeLinecap="round" strokeWidth="1.5" d="M1 1l6 6m0-6L1 7" />
                  </svg>
                </Link>
              </span>
            )}
          </div>
        )}
      </div>
      
      {/* Blog Posts */}
      {filteredPosts.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPosts.map((post) => (
            <article key={post.slug} className="group">
              <div className="overflow-hidden rounded-lg mb-4">
                <div className="h-48 w-full overflow-hidden rounded-lg">
                  <Image
                    src={postImages[post.slug]?.image || defaultImage.image}
                    alt={postImages[post.slug]?.alt || defaultImage.alt}
                    width={400}
                    height={192}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                </div>
              </div>
              <div className="flex flex-wrap gap-2 mb-2">
                {post.categories.map((category) => (
                  <Link 
                    key={category} 
                    href={`/blog?category=${encodeURIComponent(category)}`}
                    className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-indigo-100 text-indigo-800 hover:bg-indigo-200 dark:bg-indigo-900 dark:text-indigo-100 dark:hover:bg-indigo-800 transition-colors"
                  >
                    {category}
                  </Link>
                ))}
              </div>
              <h2 className="text-xl font-bold mb-2 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                <Link href={`/blog/${post.slug}`}>
                  {post.title}
                </Link>
              </h2>
              <p className="text-gray-600 dark:text-gray-300 mb-4 line-clamp-2">
                {post.excerpt}
              </p>
              <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
                <div className="flex items-center mr-4">
                  <Calendar className="h-4 w-4 mr-1" />
                  <time dateTime={post.date}>
                    {new Date(post.date).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'short',
                      day: 'numeric',
                    })}
                  </time>
                </div>
                <div className="flex items-center">
                  <Clock className="h-4 w-4 mr-1" />
                  <span>{post.readingTime}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">No posts found</h3>
          <p className="text-gray-600 dark:text-gray-400">
            We couldn't find any posts matching your criteria. Try adjusting your search or filters.
          </p>
        </div>
      )}
    </div>
  );
}
