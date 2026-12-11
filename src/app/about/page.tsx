import Image from 'next/image';
import Link from 'next/link';
import { Mail, Twitter, Github, Linkedin, Code, Lightbulb, Users, Heart } from 'lucide-react';

import { editorialMetadata } from '@/lib/editorial-routing';

export const metadata = editorialMetadata(
  'About Emmanuel Ogugua',
  'Meet Emmanuel Ogugua and explore his projects in technology, entrepreneurship, farm operations and publishing.',
  '/about',
);

export default function AboutPage() {
  const skills = [
    { name: 'JavaScript/TypeScript', level: 90, category: 'Frontend' },
    { name: 'React/Next.js', level: 90, category: 'Frontend' },
    { name: 'Node.js', level: 85, category: 'Backend' },
    { name: 'Python', level: 80, category: 'Backend' },
    { name: 'PostgreSQL/MongoDB', level: 80, category: 'Database' },
  ];

  const values = [
    {
      icon: Heart,
      title: 'Innovation Driven',
      description: 'Integrating innovation principles with technological procedures to create meaningful impact and drive transformative solutions.'
    },
    {
      icon: Users,
      title: 'Community Focused',
      description: 'Building solutions that serve communities and create lasting positive change.'
    },
    {
      icon: Lightbulb,
      title: 'Innovation First',
      description: 'Always pushing boundaries and exploring new technologies to solve complex problems.'
    }
  ];

  const projects = [
    {
      title: 'Emmdra Empire',
      description: 'Online shop and blog for fashion, beauty and lifestyle',
      tech: ['Next.js', 'Supabase', 'Stripe'],
      status: 'Live',
      liveUrl: 'https://emmdra-empire.vercel.app',
      blogSlug: 'emmdra-empire-lifestyle-platform-launch'
    },
    {
      title: 'PoshPOULE Farms',
      description: 'Farm shop and pre-orders for eggs and farm produce',
      tech: ['Next.js', 'React', 'TypeScript', 'Supabase'],
      status: 'Live',
      liveUrl: 'https://poshpoule-farms.vercel.app',
      blogSlug: 'poshpoule-farms-erp-agricultural-ecommerce'
    },
    {
      title: 'Jepligom Ministry Portal',
      description: 'Website and member portal for Jesus Power Liberation Gospel Global Ministry',
      tech: ['React', 'TypeScript', 'Firebase'],
      status: 'Live',
      liveUrl: 'https://jepligom-ministry-portal.vercel.app',
      blogSlug: 'jepligom-ministry-portal-digital-transformation'
    },
    {
      title: 'CEOTR Ltd ERP Suite',
      description: 'Company website for CEOTR Ltd: construction, IT and consulting',
      tech: ['React', 'Vite', 'Node.js'],
      status: 'Live',
      liveUrl: 'https://ceotr-ltd-erp-suite.vercel.app',
      blogSlug: 'ceotr-ltd-erp-suite-business-transformation'
    },
    {
      title: 'Zereth Cakes Hub',
      description: 'Cake shop with custom orders from local bakers',
      tech: ['React', 'TypeScript', 'Firebase'],
      status: 'Live',
      liveUrl: 'https://zereth-cakes-hub.vercel.app',
      blogSlug: 'zereth-cakes-hub-modern-bakery-platform'
    },
    {
      title: 'FinanceFlow Pro',
      description: 'Tool for tracking investments',
      tech: ['Next.js', 'PostgreSQL', 'Chart.js'],
      status: 'In Development',
      liveUrl: 'https://financeflow-pro.vercel.app',
      blogSlug: 'financeflow-pro-professional-investment-platform'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-br from-indigo-600 via-blue-600 to-purple-700 text-white">
        <div className="absolute inset-0 bg-[url('/images/grid.svg')] bg-center opacity-10"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
        <div className="relative max-w-7xl mx-auto px-4 py-24 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="mb-8">
              <div className="inline-flex items-center justify-center w-32 h-32 rounded-full bg-white/10 backdrop-blur-sm mb-6 ring-4 ring-white/20">
                <Image
                  src="/optimized/CEO.png"
                  alt="Emmanuel Ogugua"
                  width={120}
                  height={120}
                  className="rounded-full object-cover ring-2 ring-white/30"
                  priority
                />
              </div>
            </div>
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6">
              Emmanuel Ogugua
            </h1>
            <p className="mx-auto max-w-3xl text-xl md:text-2xl text-indigo-100 mb-8 leading-relaxed">
              Full-Stack Developer | Tech Entrepreneur | Faith-Driven Leader
            </p>
            <p className="mx-auto max-w-2xl text-lg text-indigo-200 mb-10">
              I build web apps and business tools for small businesses in Nigeria.
            </p>
            <div className="flex justify-center space-x-6">
              <a href="https://x.com/emmachuka" target="_blank" rel="noopener noreferrer" className="p-3 bg-white/10 backdrop-blur-sm rounded-full text-indigo-100 hover:text-white hover:bg-white/20 transition-all duration-200" aria-label="X (formerly Twitter)">
                <Twitter className="h-6 w-6" />
              </a>
              <a href="https://github.com/e-ogugua" target="_blank" rel="noopener noreferrer" className="p-3 bg-white/10 backdrop-blur-sm rounded-full text-indigo-100 hover:text-white hover:bg-white/20 transition-all duration-200" aria-label="GitHub">
                <Github className="h-6 w-6" />
              </a>
              <a href="https://www.linkedin.com/in/emmanuelogugua" target="_blank" rel="noopener noreferrer" className="p-3 bg-white/10 backdrop-blur-sm rounded-full text-indigo-100 hover:text-white hover:bg-white/20 transition-all duration-200" aria-label="LinkedIn">
                <Linkedin className="h-6 w-6" />
              </a>
              <a href="mailto:emmachuka@gmail.com" className="p-3 bg-white/10 backdrop-blur-sm rounded-full text-indigo-100 hover:text-white hover:bg-white/20 transition-all duration-200" aria-label="Email">
                <Mail className="h-6 w-6" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        {/* About Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
          <div className="order-2 lg:order-1">
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl blur-lg opacity-20"></div>
              <div className="relative aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl">
                <Image
                  src="/optimized/Ceo_tech_work.png"
                  alt="Emmanuel Ogugua - Full-Stack Developer"
                  fill
                  className="object-cover"
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>
                <div className="absolute bottom-6 left-6 right-6">
                  <p className="text-white text-lg font-semibold mb-2">Emmanuel Ogugua</p>
                  <p className="text-white/80 text-sm">CEO & Founder, CEO Writes</p>
                </div>
              </div>
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <div className="mb-8">
              <span className="inline-flex items-center px-4 py-2 rounded-full text-sm font-medium bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200 mb-6">
                About Me
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-6">
                About Me
              </h2>
            </div>

            <div className="space-y-6 text-gray-600 dark:text-gray-300 text-lg leading-relaxed">
              <p>
                Hello, I&apos;m Emmanuel Ogugua, a full-stack developer and entrepreneur based in Enugu, Nigeria.
                I build websites and web apps, mostly for small businesses, farms and community groups.
              </p>
              <p>
                I started out curious about how things work, and that turned into building software. I like making tools
                that people around me can actually use.
              </p>
              <p>
                My faith guides how I work: be honest with clients, finish what I start, and build things that help the community.
              </p>
            </div>

          </div>
        </div>

        {/* Values Section */}
        <div className="mb-24">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-6">
              My Core Values
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              The principles that guide my work and shape every project I undertake
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <div key={index} className="group p-8 bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <value.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">{value.title}</h3>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Skills Section */}
        <div className="mb-24">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-6">
              Tools I Use
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              The languages and tools I work with most
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {['Frontend', 'Backend', 'Database'].map((category) => (
              <div key={category} className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6 flex items-center">
                  <Code className="w-5 h-5 mr-2 text-blue-600" />
                  {category}
                </h3>
                <div className="space-y-6">
                  {skills.filter(skill => skill.category === category).map((skill, index) => (
                    <div key={index}>
                      <span className="font-medium text-gray-700 dark:text-gray-300">{skill.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Featured Projects */}
        <div className="mb-24">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-6">
              Featured Projects
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Some of my recent work
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <div key={index} className="group bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
                <div className="mb-6">
                  <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
                    project.status === 'Live'
                      ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                      : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
                  }`}>
                    {project.status}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  {project.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((tech, techIndex) => (
                    <span key={techIndex} className="px-3 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-full text-sm">
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex gap-3">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center px-4 py-2 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    Visit Live Site
                  </a>
                  <Link
                    href={`/blog/${project.blogSlug}`}
                    className="inline-flex items-center justify-center px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 font-semibold rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                  >
                    Read Story
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Connect Section */}
        <div className="bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-3xl p-12">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-6">
              Let&apos;s Connect
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              I am happy to talk about projects, collaborations, or technology and faith.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <a href="https://x.com/emmachuka" target="_blank" rel="noopener noreferrer" className="group p-6 bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center mb-4 group-hover:bg-blue-200 dark:group-hover:bg-blue-800/50 transition-colors">
                <Twitter className="w-6 h-6 text-blue-500" />
              </div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">X (Twitter)</h3>
              <p className="text-sm text-gray-600 dark:text-gray-300 mb-3">@emmachuka</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">Follow me on X</p>
            </a>

            <a href="https://github.com/e-ogugua" target="_blank" rel="noopener noreferrer" className="group p-6 bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <div className="w-12 h-12 bg-gray-100 dark:bg-gray-700 rounded-xl flex items-center justify-center mb-4 group-hover:bg-gray-200 dark:group-hover:bg-gray-600 transition-colors">
                <Github className="w-6 h-6 text-gray-800 dark:text-gray-200" />
              </div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">GitHub</h3>
              <p className="text-sm text-gray-600 dark:text-gray-300 mb-3">@e-ogugua</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">View my projects</p>
            </a>

            <a href="https://linkedin.com/in/emmanuelogugua" target="_blank" rel="noopener noreferrer" className="group p-6 bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center mb-4 group-hover:bg-blue-200 dark:group-hover:bg-blue-800/50 transition-colors">
                <Linkedin className="w-6 h-6 text-blue-600 dark:text-blue-400" />
              </div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">LinkedIn</h3>
              <p className="text-sm text-gray-600 dark:text-gray-300 mb-3">emmanuelogugua</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">Professional network</p>
            </a>

            <a href="mailto:emmachuka@gmail.com" className="group p-6 bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <div className="w-12 h-12 bg-green-100 dark:bg-green-900/30 rounded-xl flex items-center justify-center mb-4 group-hover:bg-green-200 dark:group-hover:bg-green-800/50 transition-colors">
                <Mail className="w-6 h-6 text-green-600 dark:text-green-400" />
              </div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Email</h3>
              <p className="text-sm text-gray-600 dark:text-gray-300 mb-3">emmachuka@gmail.com</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">Get in touch</p>
            </a>
          </div>

          <div className="text-center mt-12">
            <p className="text-gray-600 dark:text-gray-300 mb-6">
              Ready to work together or discuss new opportunities?
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-8 py-4 text-lg font-semibold text-white shadow-lg hover:from-blue-700 hover:to-purple-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-all duration-200 hover:scale-105"
            >
              Start a Conversation
              <svg className="ml-2 h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
