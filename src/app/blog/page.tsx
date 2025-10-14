import Link from 'next/link';
import Image from 'next/image';
import { Search, Calendar, Clock } from 'lucide-react';
import { getAllPosts, getAllCategories, getFeaturedPosts } from '@/lib/api';
import { Metadata } from 'next';
import { postImages, defaultImage } from '@/lib/post-images';
import { Category } from '@/types/blog';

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
  const featuredPosts = await getFeaturedPosts(1);
  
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
      ? post.categories.includes(categoryFilter as Category)
      : true;
      
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-blue-900 py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-grid-slate-100 [mask-image:linear-gradient(0deg,white,rgba(255,255,255,0.6))] dark:bg-grid-slate-700/25 dark:[mask-image:linear-gradient(0deg,rgba(255,255,255,0.1),rgba(255,255,255,0.5))]" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="inline-flex items-center justify-center p-2 bg-blue-100 dark:bg-blue-900/30 rounded-full mb-6">
              <Search className="h-8 w-8 text-blue-600 dark:text-blue-400" />
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6">
              Explore Our
              <span className="block bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Latest Insights
              </span>
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto mb-8">
              Discover actionable insights on business strategy, technology trends, faith-driven leadership, and personal growth from industry experts.
            </p>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-white dark:from-gray-900 to-transparent" />
      </section>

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
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M1 1l6 6m0-6L1 7" />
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
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M1 1l6 6m0-6L1 7" />
                    </svg>
                  </Link>
                </span>
              )}
            </div>
          )}
        {/* Featured Post */}
        {featuredPosts.length > 0 && (
          <div className="mb-16">
            <h2 className="text-2xl font-bold mb-8 text-gray-900 dark:text-white">Featured Article</h2>
            <div className="bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="md:flex">
                <div className="md:w-1/2">
                  <Image
                    src={postImages[featuredPosts[0].slug]?.image || defaultImage.image}
                    alt={postImages[featuredPosts[0].slug]?.alt || defaultImage.alt}
                    width={600}
                    height={400}
                    className="w-full h-64 md:h-full object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
                <div className="md:w-1/2 p-8 flex flex-col justify-center">
                  <div className="flex flex-wrap gap-2 mb-4">
                    {featuredPosts[0].categories.map((category) => (
                      <span key={category} className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
                        {category}
                      </span>
                    ))}
                  </div>
                  <h3 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">
                    <Link href={`/blog/${featuredPosts[0].slug}`} className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                      {featuredPosts[0].title}
                    </Link>
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                    {featuredPosts[0].excerpt}
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
                      <Calendar className="h-4 w-4 mr-1" />
                      <time dateTime={featuredPosts[0].date}>
                        {new Date(featuredPosts[0].date).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric',
                        })}
                      </time>
                    </div>
                    <Link href={`/blog/${featuredPosts[0].slug}`} className="inline-flex items-center text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 font-semibold">
                      Read More →
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      {filteredPosts.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPosts.map((post) => (
            <article key={post.slug} className="group">
              <div className="relative overflow-hidden rounded-lg mb-4 group">
                <div className="h-48 w-full overflow-hidden rounded-lg">
                  <Image
                    src={postImages[post.slug]?.image || defaultImage.image}
                    alt={postImages[post.slug]?.alt || defaultImage.alt}
                    width={400}
                    height={192}
                    className="h-full w-full object-cover transform transition-transform duration-300 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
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
            We couldn&apos;t find any posts matching your criteria. Try adjusting your search or filters.
          </p>
        </div>
      )}
    </div>
  );
}
