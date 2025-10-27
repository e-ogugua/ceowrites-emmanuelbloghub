import Link from 'next/link';
import { Search } from 'lucide-react';
import { getAllPosts, getAllCategories } from '@/lib/api';
import { Metadata } from 'next';
import { BlogPostCard } from '@/components/blog/BlogPostCard';

// Developed by CEO – Chukwuka Emmanuel Ogugua for EmmanuelOS

export const metadata: Metadata = {
  title: 'Blog | CEO Writes',
  description: 'Thoughts and insights on business, technology, faith, and personal growth',
};

const POSTS_PER_PAGE = 9; // Limit posts per page for performance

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
  const page = parseInt(searchParams.page as string || '1');

  // Filter posts based on search query and category
  const filteredPosts = allPosts.filter(post => {
    const matchesSearch = searchQuery
      ? post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.content.toLowerCase().includes(searchQuery.toLowerCase())
      : true;

    const matchesCategory = categoryFilter
      ? post.categories.some(cat => cat === categoryFilter)
      : true;

    return matchesSearch && matchesCategory;
  });

  // Pagination logic
  const totalPages = Math.ceil(filteredPosts.length / POSTS_PER_PAGE);
  const startIndex = (page - 1) * POSTS_PER_PAGE;
  const endIndex = startIndex + POSTS_PER_PAGE;
  const paginatedPosts = filteredPosts.slice(startIndex, endIndex);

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
      </div>
      
      {/* Blog Posts */}
      {paginatedPosts.length > 0 ? (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {paginatedPosts.map((post) => (
              <BlogPostCard key={post.slug} post={post} />
            ))}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex justify-center items-center mt-12 gap-2">
              {page > 1 && (
                <Link
                  href={{
                    pathname: '/blog',
                    query: {
                      ...(searchQuery && { q: searchQuery }),
                      ...(categoryFilter && { category: categoryFilter }),
                      page: page - 1
                    }
                  }}
                  className="px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                >
                  Previous
                </Link>
              )}

              <span className="px-4 py-2 text-sm font-medium text-gray-500 dark:text-gray-400">
                Page {page} of {totalPages}
              </span>

              {page < totalPages && (
                <Link
                  href={{
                    pathname: '/blog',
                    query: {
                      ...(searchQuery && { q: searchQuery }),
                      ...(categoryFilter && { category: categoryFilter }),
                      page: page + 1
                    }
                  }}
                  className="px-4 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors"
                >
                  Next
                </Link>
              )}
            </div>
          )}
        </>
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
