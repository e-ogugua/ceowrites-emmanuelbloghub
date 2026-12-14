import Link from 'next/link';
import { ArrowRight, PenSquare, Users, Lightbulb, TrendingUp, Star, DollarSign, Briefcase, Headphones, BookOpen } from 'lucide-react';
import { getAllPosts, getFeaturedPosts } from '@/lib/api';
import { editorialMetadata, SITE_ORIGIN } from '@/lib/editorial-routing';
import { NewsletterForm } from '@/components/ui/NewsletterForm';
import { FeaturedPostCard } from '@/components/blog/FeaturedPostCard';

// Developed by CEO – Chukwuka Emmanuel Ogugua for EmmanuelOS

export const metadata = editorialMetadata(
  'CEO Writes by Emmanuel Ogugua | Business & Technology',
  'CEO Writes is Emmanuel Ogugua’s collection of essays about entrepreneurship, technology, faith, leadership and personal growth.',
  '/',
);

export default async function Home() {
  const [featuredPosts, allPosts] = await Promise.all([getFeaturedPosts(9), getAllPosts()]);

  return (
    <div className="container mx-auto px-4 py-8 mt-16">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'WebSite', name: 'CEO Writes', url: SITE_ORIGIN + '/' }) }} />
      {/* Hero Section */}
      <section className="relative text-center py-20 md:py-32 overflow-hidden">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900" />

        {/* Content */}
        <div className="relative max-w-4xl mx-auto">
          <div className="mb-8">
            <span className="inline-flex items-center px-4 py-2 rounded-full text-sm font-medium bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200 mb-6">
              <PenSquare className="w-4 h-4 mr-2" />
              Welcome to CEO Writes
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6 bg-gradient-to-r from-gray-900 via-blue-800 to-purple-800 dark:from-white dark:via-blue-200 dark:to-purple-200 bg-clip-text text-transparent leading-tight">
            CEO Writes
            <span className="block">by Emmanuel Ogugua</span>
          </h1>

          <p className="text-lg sm:text-xl md:text-2xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto mb-10 leading-relaxed">
            Deep dives into business strategy, technology trends, faith-driven leadership, and personal growth.
            Professional insights on entrepreneurship and technology in Africa.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Link
              href="/blog"
              className="group inline-flex items-center justify-center rounded-lg bg-blue-600 px-6 py-4 text-base font-semibold text-white shadow-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:bg-blue-700 dark:hover:bg-blue-600 transition-all duration-200 hover:scale-105 focus:scale-105"
            >
              Explore Articles
              <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href="/about"
              className="inline-flex items-center justify-center rounded-lg border-2 border-gray-300 bg-white px-6 py-4 text-base font-semibold text-gray-700 shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700 transition-all duration-200 focus:bg-gray-50 dark:focus:bg-gray-700"
            >
              Learn More
            </Link>
          </div>

        </div>
      </section>

      {/* Featured Topics */}
      <section className="py-16 bg-gray-50 dark:bg-gray-900/50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 text-gray-900 dark:text-white">
              What You&apos;ll Find Here
            </h2>
            <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Insights across business strategy, technology trends, leadership, and personal growth.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: TrendingUp,
                title: "Business Strategy",
                description: "Practical frameworks for scaling businesses and driving growth in competitive markets."
              },
              {
                icon: Lightbulb,
                title: "Technology Trends",
                description: "Latest developments in AI, digital transformation, and emerging technologies."
              },
              {
                icon: Users,
                title: "Leadership",
                description: "Building high-performing teams and creating cultures of innovation and excellence."
              },
              {
                icon: PenSquare,
                title: "Personal Growth",
                description: "Developing the mindset and habits needed for sustained success and fulfillment."
              }
            ].map((topic, index) => (
              <div key={index} className="group p-6 bg-white dark:bg-gray-800 rounded-xl shadow-sm hover:shadow-md transition-all duration-200 hover:-translate-y-1">
                <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center mb-4 group-hover:bg-blue-200 dark:group-hover:bg-blue-800 transition-colors">
                  <topic.icon className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-gray-900 dark:text-white">{topic.title}</h3>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed">{topic.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Posts */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-12 gap-4">
            <div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 text-gray-900 dark:text-white">
                Featured Articles
              </h2>
              <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-300">
                In-depth analysis and actionable insights from recent publications.
              </p>
            </div>
            <Link
              href="/blog"
              className="inline-flex items-center justify-center rounded-lg px-4 py-3 text-sm font-semibold text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors duration-200 group"
            >
              View all posts
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          {/* Featured Posts Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredPosts.map((post) => (
              <FeaturedPostCard key={post.slug} post={post} />
            ))}
          </div>

          <div className="text-center mt-12 sm:hidden">
            <Link
              href="/blog"
              className="inline-flex items-center justify-center rounded-lg px-4 py-3 text-sm font-semibold text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors duration-200 group"
            >
              View all posts
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto">
          <NewsletterForm variant="hero" className="shadow-2xl" />
        </div>
      </section>

      {/* Latest Insights & Categories */}
      <section className="py-20 bg-gray-50 dark:bg-gray-900/50">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Categories Overview */}
            <div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-8 text-gray-900 dark:text-white">
                Explore by Category
              </h2>
              <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-300 mb-10">
                Discover insights across business strategy, technology trends, leadership, and personal growth.
              </p>

              <div className="grid grid-cols-2 gap-6">
                {[
                  { name: 'Business Strategy', filter: 'Business', color: 'from-blue-500 to-purple-600' },
                  { name: 'Technology', filter: 'Technology', color: 'from-green-500 to-teal-600' },
                  { name: 'Leadership', filter: 'Leadership', color: 'from-orange-500 to-red-600' },
                  { name: 'Personal Growth', filter: 'Personal Growth', color: 'from-pink-500 to-rose-600' }
                ].map((category, index) => {
                  const count = allPosts.filter(post => post.categories.some(value => value === category.filter)).length;
                  return (
                  <Link
                    key={index}
                    href={`/blog?category=${encodeURIComponent(category.filter)}`}
                    className="group bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 p-6"
                  >
                    <div className={`w-12 h-12 bg-gradient-to-br ${category.color} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                      <span className="text-white font-bold text-lg">{category.name.charAt(0)}</span>
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                      {category.name}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-300">
                      {count} {count === 1 ? 'article' : 'articles'}
                    </p>
                  </Link>
                  );
                })}
              </div>
            </div>

            {/* Featured Categories Grid */}
            <div>
              <h3 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white mb-8">
                Popular Topics
              </h3>

              <div className="space-y-4">
                {[
                  { title: 'African Tech Innovation', description: 'Latest developments in African technology and startup ecosystem', category: 'Technology' },
                  { title: 'Business Growth Strategies', description: 'Proven frameworks for scaling businesses in emerging markets', category: 'Business' },
                  { title: 'Faith-Driven Leadership', description: 'Integrating spiritual principles with modern business practices', category: 'Leadership' },
                  { title: 'Digital Transformation', description: 'How technology is reshaping traditional business models', category: 'Technology' }
                ].map((topic, index) => (
                  <div key={index} className="group bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 p-6 cursor-pointer">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200 mb-3">
                          {topic.category}
                        </span>
                        <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                          {topic.title}
                        </h4>
                        <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                          {topic.description}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center text-sm text-blue-600 dark:text-blue-400 font-semibold group-hover:translate-x-1 transition-transform">
                      Read More →
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services & Monetization Opportunities */}
      <section className="py-20 bg-gray-50 dark:bg-gray-900/50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 text-gray-900 dark:text-white">
              Services
            </h2>
            <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Besides writing, I take on a few kinds of work. Message me and I will send a quote.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white dark:bg-gray-800 rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-200 hover:animate-hover-lift focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center mb-6">
                <Briefcase className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">Business Consulting</h3>
              <p className="text-gray-600 dark:text-gray-300 mb-6">
                Business advice and planning for small businesses and startups.
              </p>
              <div className="text-2xl font-bold text-blue-600 dark:text-blue-400 mb-2">Message me for a quote</div>
              <Link href="/contact?inquiry=consulting" className="inline-flex items-center text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 rounded-lg px-2 py-1 transition-colors">
                Book Consultation →
              </Link>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-200 hover:animate-hover-lift focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2">
              <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-teal-600 rounded-xl flex items-center justify-center mb-6">
                <Headphones className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">Speaking Engagements</h3>
              <p className="text-gray-600 dark:text-gray-300 mb-6">
                Keynote speeches, workshops, and panel discussions on business strategy, technology, and leadership.
              </p>
              <div className="text-2xl font-bold text-green-600 dark:text-green-400 mb-2">Message me for a quote</div>
              <Link href="/contact?inquiry=speaking" className="inline-flex items-center text-green-600 dark:text-green-400 hover:text-green-800 dark:hover:text-green-300 font-semibold focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 rounded-lg px-2 py-1 transition-colors">
                Book Speaking →
              </Link>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-200 hover:animate-hover-lift focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-600 rounded-xl flex items-center justify-center mb-6">
                <DollarSign className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">Advertising & Sponsorships</h3>
              <p className="text-gray-600 dark:text-gray-300 mb-6">
                Partner with us through sponsored content, newsletter sponsorships, and strategic advertising opportunities.
              </p>
              <div className="text-2xl font-bold text-purple-600 dark:text-purple-400 mb-2">Message me for a quote</div>
              <Link href="/contact?inquiry=partnership" className="inline-flex items-center text-purple-600 dark:text-purple-400 hover:text-purple-800 dark:hover:text-purple-300 font-semibold focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 rounded-lg px-2 py-1 transition-colors">
                Get in touch →
              </Link>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-200 hover:animate-hover-lift focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2">
              <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-red-600 rounded-xl flex items-center justify-center mb-6">
                <Users className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">Business Partnerships</h3>
              <p className="text-gray-600 dark:text-gray-300 mb-6">
                Strategic partnerships, affiliate marketing, and co-marketing opportunities for mutual growth.
              </p>
              <div className="text-2xl font-bold text-orange-600 dark:text-orange-400 mb-2">Message me for a quote</div>
              <Link href="/contact?inquiry=partnership" className="inline-flex items-center text-orange-600 dark:text-orange-400 hover:text-orange-800 dark:hover:text-orange-300 font-semibold focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2 rounded-lg px-2 py-1 transition-colors">
                Explore Partnerships →
              </Link>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-200 hover:animate-hover-lift focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2">
              <div className="w-16 h-16 bg-gradient-to-br from-indigo-500 to-blue-600 rounded-xl flex items-center justify-center mb-6">
                <BookOpen className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">Premium Content</h3>
              <p className="text-gray-600 dark:text-gray-300 mb-6">
                Exclusive guides, templates, and in-depth resources for serious business professionals.
              </p>
              <div className="text-2xl font-bold text-indigo-600 dark:text-indigo-400 mb-2">Coming Soon</div>
              <Link href="/contact?inquiry=newsletter" className="inline-flex items-center text-indigo-600 dark:text-indigo-400 hover:text-indigo-800 dark:hover:text-indigo-300 font-semibold focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 rounded-lg px-2 py-1 transition-colors">
                Ask to be notified →
              </Link>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-200 hover:animate-hover-lift focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2">
              <div className="w-16 h-16 bg-gradient-to-br from-yellow-500 to-orange-600 rounded-xl flex items-center justify-center mb-6">
                <Star className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">Custom Projects</h3>
              <p className="text-gray-600 dark:text-gray-300 mb-6">
                Websites, web apps and online shops built for your business.
              </p>
              <div className="text-2xl font-bold text-yellow-600 dark:text-yellow-400 mb-2">Message me for a quote</div>
              <Link href="/contact?inquiry=project" className="inline-flex items-center text-yellow-600 dark:text-yellow-400 hover:text-yellow-800 dark:hover:text-yellow-300 font-semibold focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:ring-offset-2 rounded-lg px-2 py-1 transition-colors">
                Start Project →
              </Link>
            </div>
          </div>

          <div className="text-center mt-16">
            <p className="text-gray-600 dark:text-gray-300 mb-6">
              Ready to work together or explore partnership opportunities?
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-4 text-base font-semibold text-white shadow-lg hover:from-blue-700 hover:to-purple-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-all duration-200 hover:scale-105 focus:scale-105"
            >
              Get In Touch
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto">
          <NewsletterForm variant="hero" className="shadow-2xl" />
        </div>
      </section>
    </div>
  );
}
