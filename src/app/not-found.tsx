import Link from 'next/link';
import { ArrowLeft, Home, BookOpen, Search, Mail } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-800">
      <div className="container mx-auto px-4 py-8 mt-16">
        <div className="max-w-4xl mx-auto text-center">
          {/* 404 Header */}
          <div className="mb-12">
            <h1 className="text-8xl md:text-9xl font-bold text-gray-300 dark:text-gray-700 mb-4">
              404
            </h1>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Page Not Found
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto mb-8">
              Sorry, the page you&apos;re looking for doesn&apos;t exist. It might have been moved, deleted, or you entered the wrong URL.
            </p>
          </div>

          {/* Quick Actions */}
          <div className="mb-12">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-3xl mx-auto">
              <Link
                href="/"
                className="group p-6 bg-white dark:bg-gray-800 rounded-xl shadow-sm hover:shadow-md transition-all duration-200 hover:-translate-y-1"
              >
                <Home className="w-8 h-8 text-blue-600 dark:text-blue-400 mx-auto mb-3 group-hover:scale-110 transition-transform" />
                <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Home</h3>
                <p className="text-sm text-gray-600 dark:text-gray-300">Back to homepage</p>
              </Link>

              <Link
                href="/blog"
                className="group p-6 bg-white dark:bg-gray-800 rounded-xl shadow-sm hover:shadow-md transition-all duration-200 hover:-translate-y-1"
              >
                <BookOpen className="w-8 h-8 text-blue-600 dark:text-blue-400 mx-auto mb-3 group-hover:scale-110 transition-transform" />
                <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Blog</h3>
                <p className="text-sm text-gray-600 dark:text-gray-300">Browse articles</p>
              </Link>

              <Link
                href="/about"
                className="group p-6 bg-white dark:bg-gray-800 rounded-xl shadow-sm hover:shadow-md transition-all duration-200 hover:-translate-y-1"
              >
                <Search className="w-8 h-8 text-blue-600 dark:text-blue-400 mx-auto mb-3 group-hover:scale-110 transition-transform" />
                <h3 className="font-semibold text-gray-900 dark:text-white mb-2">About</h3>
                <p className="text-sm text-gray-600 dark:text-gray-300">Learn more</p>
              </Link>

              <Link
                href="/contact"
                className="group p-6 bg-white dark:bg-gray-800 rounded-xl shadow-sm hover:shadow-md transition-all duration-200 hover:-translate-y-1"
              >
                <Mail className="w-8 h-8 text-blue-600 dark:text-blue-400 mx-auto mb-3 group-hover:scale-110 transition-transform" />
                <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Contact</h3>
                <p className="text-sm text-gray-600 dark:text-gray-300">Get in touch</p>
              </Link>
            </div>
          </div>

          {/* Search Suggestion */}
          <div className="mb-12 p-8 bg-blue-50 dark:bg-blue-900/20 rounded-xl">
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
              Looking for something specific?
            </h3>
            <p className="text-gray-600 dark:text-gray-300 mb-6">
              Try searching for articles or browse our popular categories:
            </p>
            <div className="flex flex-wrap gap-3 justify-center">
              {['Business Strategy', 'Technology', 'Leadership', 'Personal Growth', 'Africa'].map((category) => (
                <Link
                  key={category}
                  href={`/blog?category=${encodeURIComponent(category)}`}
                  className="px-4 py-2 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded-full text-sm font-medium hover:bg-blue-200 dark:hover:bg-blue-800 transition-colors"
                >
                  {category}
                </Link>
              ))}
            </div>
          </div>

          {/* Back Navigation */}
          <div className="mb-8">
            <Link
              href="/"
              className="inline-flex items-center text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 font-medium group transition-colors duration-200"
            >
              <ArrowLeft className="h-4 w-4 mr-2 transition-transform group-hover:-translate-x-1" />
              Back to Homepage
            </Link>
          </div>

          {/* Footer Message */}
          <div className="text-sm text-gray-500 dark:text-gray-400 border-t border-gray-200 dark:border-gray-700 pt-8">
            <p>If you believe this page should exist, please <Link href="/contact" className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 underline">let us know</Link>.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
