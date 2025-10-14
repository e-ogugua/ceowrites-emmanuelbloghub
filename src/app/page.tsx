import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, PenSquare, Users, Lightbulb, TrendingUp, Star, DollarSign, Briefcase, Headphones, BookOpen } from 'lucide-react';
import { getFeaturedPosts } from '@/lib/api';
import { postImages, defaultImage } from '@/lib/post-images';
import { NewsletterForm } from '@/components/ui/NewsletterForm';

export default async function Home() {
  const featuredPosts = await getFeaturedPosts(9);

  return (
    <div className="container mx-auto px-4 py-8 mt-16">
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

          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-gray-900 via-blue-800 to-purple-800 dark:from-white dark:via-blue-200 dark:to-purple-200 bg-clip-text text-transparent leading-tight">
            Insights That Drive
            <span className="block">Success</span>
          </h1>

          <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto mb-10 leading-relaxed">
            Deep dives into business strategy, technology trends, faith-driven leadership, and personal growth.
            Join thousands of professionals who trust CEO Writes for actionable insights.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Link
              href="/blog"
              className="group inline-flex items-center justify-center rounded-xl bg-blue-600 px-8 py-4 text-lg font-semibold text-white shadow-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:bg-blue-700 dark:hover:bg-blue-600 transition-all duration-200 hover:scale-105"
            >
              Explore Articles
              <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href="/about"
              className="inline-flex items-center justify-center rounded-xl border-2 border-gray-300 bg-white px-8 py-4 text-lg font-semibold text-gray-700 shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700 transition-all duration-200"
            >
              Learn More
            </Link>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
            <div className="text-center">
              <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">50+</div>
              <div className="text-gray-600 dark:text-gray-300">Articles Published</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">10K+</div>
              <div className="text-gray-600 dark:text-gray-300">Monthly Readers</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">5</div>
              <div className="text-gray-600 dark:text-gray-300">Years Experience</div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Topics */}
      <section className="py-16 bg-gray-50 dark:bg-gray-900/50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900 dark:text-white">
              What You&apos;ll Find Here
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Curated insights across key areas that matter for modern leaders and entrepreneurs.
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
          <div className="flex justify-between items-center mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900 dark:text-white">
                Featured Articles
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-300">
                In-depth analysis and actionable insights from recent publications.
              </p>
            </div>
            <Link href="/blog" className="hidden md:flex items-center text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 font-semibold group">
              View all posts
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          {/* Featured Posts Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredPosts.map((post) => (
              <article key={post.slug} className="group bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-2">
                <div className="relative overflow-hidden">
                  <Link href={`/blog/${post.slug}`} className="block">
                    <Image
                      src={postImages[post.slug]?.image || defaultImage.image}
                      alt={postImages[post.slug]?.alt || defaultImage.alt}
                      width={600}
                      height={400}
                      className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                  </Link>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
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

                  <h3 className="text-xl font-bold mb-3 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors line-clamp-2">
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
            ))}
          </div>

          <div className="text-center mt-12 md:hidden">
            <Link href="/blog" className="inline-flex items-center text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 font-semibold group">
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
              <h2 className="text-3xl md:text-4xl font-bold mb-8 text-gray-900 dark:text-white">
                Explore by Category
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-300 mb-10">
                Discover insights across business strategy, technology trends, leadership, and personal growth.
              </p>

              <div className="grid grid-cols-2 gap-6">
                {[
                  { name: 'Business Strategy', count: 45, color: 'from-blue-500 to-purple-600' },
                  { name: 'Technology', count: 38, color: 'from-green-500 to-teal-600' },
                  { name: 'Leadership', count: 32, color: 'from-orange-500 to-red-600' },
                  { name: 'Personal Growth', count: 28, color: 'from-pink-500 to-rose-600' }
                ].map((category, index) => (
                  <Link
                    key={index}
                    href={`/blog?category=${encodeURIComponent(category.name)}`}
                    className="group p-6 bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
                  >
                    <div className={`w-12 h-12 bg-gradient-to-br ${category.color} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                      <span className="text-white font-bold text-lg">{category.name.charAt(0)}</span>
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                      {category.name}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-300">
                      {category.count} articles
                    </p>
                  </Link>
                ))}
              </div>
            </div>

            {/* Featured Categories Grid */}
            <div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-8">
                Popular Topics
              </h3>

              <div className="space-y-4">
                {[
                  { title: 'African Tech Innovation', description: 'Latest developments in African technology and startup ecosystem', category: 'Technology' },
                  { title: 'Business Growth Strategies', description: 'Proven frameworks for scaling businesses in emerging markets', category: 'Business' },
                  { title: 'Faith-Driven Leadership', description: 'Integrating spiritual principles with modern business practices', category: 'Leadership' },
                  { title: 'Digital Transformation', description: 'How technology is reshaping traditional business models', category: 'Technology' }
                ].map((topic, index) => (
                  <div key={index} className="group p-6 bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer">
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

      {/* Testimonials & Social Proof */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900 dark:text-white">
              What Readers Say
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Join thousands of professionals who trust CEO Writes for actionable business insights and leadership guidance.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: 'Sarah Johnson',
                role: 'Startup Founder',
                content: 'Emmanuel\'s insights on African tech innovation have been invaluable for scaling my fintech startup. His practical approach combines faith-based principles with modern business strategy.',
                rating: 5
              },
              {
                name: 'Michael Chen',
                role: 'Tech Entrepreneur',
                content: 'The depth of analysis in CEO Writes articles is unmatched. Emmanuel\'s ability to blend technology trends with business strategy has helped me navigate digital transformation successfully.',
                rating: 5
              },
              {
                name: 'Grace Okafor',
                role: 'Business Consultant',
                content: 'As someone who values both faith and business excellence, I find CEO Writes to be a unique voice in the industry. The content is both spiritually uplifting and practically applicable.',
                rating: 5
              }
            ].map((testimonial, index) => (
              <div key={index} className="group p-8 bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
                <div className="flex items-center mb-6">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed italic">
                  &quot;{testimonial.content}&quot;
                </p>
                <div>
                  <p className="font-semibold text-gray-900 dark:text-white">{testimonial.name}</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{testimonial.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services & Monetization Opportunities */}
      <section className="py-20 bg-gray-50 dark:bg-gray-900/50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900 dark:text-white">
              Professional Services & Opportunities
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Beyond insights, I offer strategic consulting, speaking engagements, and partnership opportunities to help your business grow.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white dark:bg-gray-800 rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center mb-6">
                <Briefcase className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">Business Consulting</h3>
              <p className="text-gray-600 dark:text-gray-300 mb-6">
                Strategic business consulting, digital transformation, and startup advisory services tailored to your needs.
              </p>
              <div className="text-2xl font-bold text-blue-600 dark:text-blue-400 mb-2">Starting at $150/hour</div>
              <Link href="/contact?inquiry=consulting" className="inline-flex items-center text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 font-semibold">
                Book Consultation →
              </Link>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
              <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-teal-600 rounded-xl flex items-center justify-center mb-6">
                <Headphones className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">Speaking Engagements</h3>
              <p className="text-gray-600 dark:text-gray-300 mb-6">
                Keynote speeches, workshops, and panel discussions on business strategy, technology, and leadership.
              </p>
              <div className="text-2xl font-bold text-green-600 dark:text-green-400 mb-2">Starting at $2,500</div>
              <Link href="/contact?inquiry=speaking" className="inline-flex items-center text-green-600 dark:text-green-400 hover:text-green-800 dark:hover:text-green-300 font-semibold">
                Book Speaking →
              </Link>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-600 rounded-xl flex items-center justify-center mb-6">
                <DollarSign className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">Advertising & Sponsorships</h3>
              <p className="text-gray-600 dark:text-gray-300 mb-6">
                Partner with us through sponsored content, newsletter sponsorships, and strategic advertising opportunities.
              </p>
              <div className="text-2xl font-bold text-purple-600 dark:text-purple-400 mb-2">Custom Packages</div>
              <Link href="/media-kit" className="inline-flex items-center text-purple-600 dark:text-purple-400 hover:text-purple-800 dark:hover:text-purple-300 font-semibold">
                View Media Kit →
              </Link>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
              <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-red-600 rounded-xl flex items-center justify-center mb-6">
                <Users className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">Business Partnerships</h3>
              <p className="text-gray-600 dark:text-gray-300 mb-6">
                Strategic partnerships, affiliate marketing, and co-marketing opportunities for mutual growth.
              </p>
              <div className="text-2xl font-bold text-orange-600 dark:text-orange-400 mb-2">Revenue Sharing</div>
              <Link href="/contact?inquiry=partnership" className="inline-flex items-center text-orange-600 dark:text-orange-400 hover:text-orange-800 dark:hover:text-orange-300 font-semibold">
                Explore Partnerships →
              </Link>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
              <div className="w-16 h-16 bg-gradient-to-br from-indigo-500 to-blue-600 rounded-xl flex items-center justify-center mb-6">
                <BookOpen className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">Premium Content</h3>
              <p className="text-gray-600 dark:text-gray-300 mb-6">
                Exclusive guides, templates, and in-depth resources for serious business professionals.
              </p>
              <div className="text-2xl font-bold text-indigo-600 dark:text-indigo-400 mb-2">Coming Soon</div>
              <Link href="/newsletter" className="inline-flex items-center text-indigo-600 dark:text-indigo-400 hover:text-indigo-800 dark:hover:text-indigo-300 font-semibold">
                Join Waitlist →
              </Link>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
              <div className="w-16 h-16 bg-gradient-to-br from-yellow-500 to-orange-600 rounded-xl flex items-center justify-center mb-6">
                <Star className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">Custom Projects</h3>
              <p className="text-gray-600 dark:text-gray-300 mb-6">
                Custom web applications, e-commerce platforms, and business automation solutions.
              </p>
              <div className="text-2xl font-bold text-yellow-600 dark:text-yellow-400 mb-2">Project-Based</div>
              <Link href="/contact?inquiry=project" className="inline-flex items-center text-yellow-600 dark:text-yellow-400 hover:text-yellow-800 dark:hover:text-yellow-300 font-semibold">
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
              className="inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-8 py-4 text-lg font-semibold text-white shadow-lg hover:from-blue-700 hover:to-purple-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-all duration-200 hover:scale-105"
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
