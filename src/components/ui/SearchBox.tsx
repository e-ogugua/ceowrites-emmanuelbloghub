'use client';

import { useState, useEffect, useRef } from 'react';
import { Search, X } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { getAllPosts } from '@/lib/api';
import { postImages, defaultImage } from '@/lib/post-images';

interface Post {
  slug: string;
  title: string;
  excerpt: string;
  categories: string[];
  date: string;
  readingTime: string;
}

interface SearchResultsProps {
  query: string;
  results: Post[];
  isVisible: boolean;
  onClose: () => void;
}

function SearchResults({ query, results, isVisible, onClose }: SearchResultsProps) {
  if (!isVisible || !query.trim()) return null;

  return (
    <div className="absolute top-full left-0 right-0 mt-2 bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 max-h-96 overflow-y-auto z-50">
      {results.length > 0 ? (
        <div className="p-4">
          <div className="text-sm text-gray-600 dark:text-gray-400 mb-3">
            Found {results.length} result{results.length !== 1 ? 's' : ''} for "{query}"
          </div>
          <div className="space-y-3">
            {results.slice(0, 5).map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="flex gap-3 p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors group"
                onClick={onClose}
              >
                <div className="flex-shrink-0">
                  <Image
                    src={postImages[post.slug]?.image || defaultImage.image}
                    alt={postImages[post.slug]?.alt || defaultImage.alt}
                    width={60}
                    height={45}
                    className="w-15 h-11 object-cover rounded"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="font-medium text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 line-clamp-2 mb-1">
                    {post.title}
                  </h4>
                  <p className="text-sm text-gray-600 dark:text-gray-300 line-clamp-2 mb-2">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400">
                    <span className="bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 px-2 py-0.5 rounded-full">
                      {post.categories[0]}
                    </span>
                    <span>{post.readingTime}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
          {results.length > 5 && (
            <div className="p-3 border-t border-gray-200 dark:border-gray-700">
              <Link
                href={`/blog?q=${encodeURIComponent(query)}`}
                className="text-sm text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 font-medium"
                onClick={onClose}
              >
                View all {results.length} results →
              </Link>
            </div>
          )}
        </div>
      ) : (
        <div className="p-8 text-center">
          <div className="text-gray-500 dark:text-gray-400 mb-2">
            No results found for "{query}"
          </div>
          <div className="text-sm text-gray-400 dark:text-gray-500">
            Try adjusting your search terms or browse our{' '}
            <Link href="/blog" className="text-blue-600 dark:text-blue-400 hover:underline">
              latest articles
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}

export function SearchBox() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Post[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Load all posts for search
  useEffect(() => {
    let mounted = true;

    const loadPosts = async () => {
      setIsLoading(true);
      try {
        const posts = await getAllPosts();
        if (mounted) {
          // Store posts in a way that can be searched
          (window as any).__searchPosts = posts;
        }
      } catch (error) {
        console.error('Failed to load posts for search:', error);
      } finally {
        if (mounted) {
          setIsLoading(false);
        }
      }
    };

    loadPosts();

    return () => {
      mounted = false;
    };
  }, []);

  // Search function
  const searchPosts = (searchQuery: string) => {
    if (!searchQuery.trim()) {
      setResults([]);
      return;
    }

    const posts = (window as any).__searchPosts || [];
    const filtered = posts.filter((post: Post) => {
      const searchTerm = searchQuery.toLowerCase();
      return (
        post.title.toLowerCase().includes(searchTerm) ||
        post.excerpt.toLowerCase().includes(searchTerm) ||
        post.categories.some(cat => cat.toLowerCase().includes(searchTerm))
      );
    });

    setResults(filtered);
  };

  // Debounced search
  useEffect(() => {
    const timer = setTimeout(() => {
      searchPosts(query);
    }, 300);

    return () => clearTimeout(timer);
  }, [query]);

  // Close search on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setQuery(e.target.value);
    setIsOpen(true);
  };

  const clearSearch = () => {
    setQuery('');
    setIsOpen(false);
    inputRef.current?.focus();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      window.location.href = `/blog?q=${encodeURIComponent(query)}`;
    }
  };

  return (
    <div className="relative w-full max-w-md" ref={searchRef}>
      <form onSubmit={handleSubmit} className="relative">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={handleInputChange}
            onFocus={() => setIsOpen(true)}
            placeholder="Search articles..."
            className="w-full pl-10 pr-10 py-2.5 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={clearSearch}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      </form>

      <SearchResults
        query={query}
        results={results}
        isVisible={isOpen}
        onClose={() => setIsOpen(false)}
      />
    </div>
  );
}
