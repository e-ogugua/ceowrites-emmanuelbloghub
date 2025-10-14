import Image from 'next/image';
import Link from 'next/link';
import { Mail, Twitter, Github, Linkedin, MapPin, Code, Lightbulb, Users, BookOpen, Award, TrendingUp, Heart, Globe, Briefcase, Star, Calendar, CheckCircle } from 'lucide-react';
import { authorImage } from '@/lib/post-images';

export const metadata = {
  title: 'About Emmanuel Ogugua | Full-Stack Developer & Tech Leader',
  description: 'Learn more about Emmanuel Ogugua - Full-stack developer, tech entrepreneur, and content creator passionate about building innovative solutions and sharing knowledge.',
};

export default function AboutPage() {
  const stats = [
    { value: '8+', label: 'Years Experience', icon: Calendar },
    { value: '25+', label: 'Projects Completed', icon: Briefcase },
    { value: '100%', label: 'Client Satisfaction', icon: Star },
  ];

  const skills = [
    { name: 'JavaScript/TypeScript', level: 90, category: 'Frontend' },
    { name: 'React/Next.js', level: 90, category: 'Frontend' },
    { name: 'Node.js', level: 85, category: 'Backend' },
    { name: 'Python', level: 80, category: 'Backend' },
    { name: 'Cloud Architecture', level: 75, category: 'DevOps' },
    { name: 'DevOps', level: 70, category: 'DevOps' },
    { name: 'PostgreSQL/MongoDB', level: 80, category: 'Database' },
    { name: 'System Design', level: 75, category: 'Database' },
  ];

  const achievements = [
    {
      icon: Award,
      title: 'Top Developer',
      description: 'Recognized as a leading developer in the Nigerian tech ecosystem',
      year: '2024'
    },
    {
      icon: TrendingUp,
      title: 'Business Growth',
      description: 'Helped scale multiple startups from concept to market leaders',
      year: '2023'
    },
    {
      icon: Globe,
      title: 'Global Impact',
      description: 'Worked with international clients across 15+ countries',
      year: '2022'
    }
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
      description: 'Revolutionary e-commerce platform empowering Nigerian women in fashion and lifestyle',
      tech: ['Next.js', 'Supabase', 'Stripe'],
      status: 'Live',
      liveUrl: 'https://emmdra-empire.vercel.app',
      blogSlug: 'emmdra-empire-lifestyle-platform-launch'
    },
    {
      title: 'PoshPOULE Farms',
      description: 'Revolutionizing agricultural e-commerce with organic products and comprehensive ERP systems',
      tech: ['Next.js', 'React', 'TypeScript', 'Supabase'],
      status: 'Live',
      liveUrl: 'https://poshpoule-farms.vercel.app',
      blogSlug: 'poshpoule-farms-erp-agricultural-ecommerce'
    },
    {
      title: 'Jepligom Ministry Portal',
      description: 'Digital transformation platform for Jesus Power Liberation Gospel Global Ministry',
      tech: ['React', 'TypeScript', 'Firebase'],
      status: 'Live',
      liveUrl: 'https://jepligom-ministry.vercel.app',
      blogSlug: 'jepligom-ministry-portal-digital-transformation'
    },
    {
      title: 'CEOTR Ltd ERP Suite',
      description: 'Enterprise resource planning for construction, IT, consulting, and software companies',
      tech: ['React', 'Vite', 'Node.js'],
      status: 'Live',
      liveUrl: 'https://ceotr-erp.vercel.app',
      blogSlug: 'ceotr-ltd-erp-suite-business-transformation'
    },
    {
      title: 'Zereth Cakes Hub',
      description: 'Modern bakery platform with custom ordering and recipe sharing community',
      tech: ['React', 'TypeScript', 'Firebase'],
      status: 'Live',
      liveUrl: 'https://zereth-cakes.vercel.app',
      blogSlug: 'zereth-cakes-hub-modern-bakery-platform'
    },
    {
      title: 'FinanceFlow Pro',
      description: 'Professional investment management platform for modern investors',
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
              Passionate about building innovative solutions that transform businesses and empower communities across Africa.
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
                Passionate About Technology & Innovation
              </h2>
            </div>

            <div className="space-y-6 text-gray-600 dark:text-gray-300 text-lg leading-relaxed">
              <p>
                Hello! I'm Emmanuel Ogugua, a passionate full-stack developer and tech entrepreneur based in Enugu, Nigeria.
                With over 8 years of experience in the tech industry, I've had the privilege of working on diverse projects that solve real-world problems and create lasting impact.
              </p>
              <p>
                My journey in technology began with a curiosity about how things work, which evolved into a deep passion for building
                innovative solutions. I believe that technology should not only solve problems but also empower communities and create opportunities.
              </p>
              <p>
                As a faith-driven leader, I integrate spiritual principles with technological innovation, creating solutions that are not only
                technically excellent but also ethically sound and community-focused.
              </p>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-3 gap-6 mt-10">
              {stats.map((stat, index) => (
                <div key={index} className="group p-6 bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <stat.icon className="w-6 h-6 text-white" />
                  </div>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white mb-1">{stat.value}</p>
                  <p className="text-sm text-gray-600 dark:text-gray-300">{stat.label}</p>
                </div>
              ))}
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
              Technical Expertise
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              A comprehensive skill set built through years of hands-on experience and continuous learning
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {['Frontend', 'Backend', 'DevOps', 'Database'].map((category) => (
              <div key={category} className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6 flex items-center">
                  <Code className="w-5 h-5 mr-2 text-blue-600" />
                  {category} Development
                </h3>
                <div className="space-y-6">
                  {skills.filter(skill => skill.category === category).map((skill, index) => (
                    <div key={index}>
                      <div className="flex justify-between mb-2">
                        <span className="font-medium text-gray-700 dark:text-gray-300">{skill.name}</span>
                        <span className="text-sm text-gray-500 dark:text-gray-400">{skill.level}%</span>
                      </div>
                      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
                        <div
                          className="bg-gradient-to-r from-blue-500 to-purple-600 h-3 rounded-full transition-all duration-1000 ease-out"
                          style={{ width: `${skill.level}%` }}
                        ></div>
                      </div>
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
              Some of my recent work that showcases the intersection of technology, business, and community impact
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

        {/* Achievements Timeline */}
        <div className="mb-24">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-6">
              Key Achievements
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Milestones that mark my journey in technology and entrepreneurship
            </p>
          </div>

          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-px h-full w-0.5 bg-gradient-to-b from-blue-500 to-purple-600"></div>
            <div className="space-y-12">
              {achievements.map((achievement, index) => (
                <div key={index} className={`relative flex items-center ${index % 2 === 0 ? 'justify-start' : 'justify-end'}`}>
                  <div className={`w-full max-w-lg ${index % 2 === 0 ? 'pr-8' : 'pl-8'}`}>
                    <div className={`p-6 bg-white dark:bg-gray-800 rounded-2xl shadow-lg ${index % 2 === 0 ? 'text-right' : 'text-left'}`}>
                      <div className={`inline-flex items-center justify-center w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl mb-4 ${index % 2 === 0 ? 'float-right ml-4' : 'float-left mr-4'}`}>
                        <achievement.icon className="w-6 h-6 text-white" />
                      </div>
                      <div className={index % 2 === 0 ? 'text-right' : 'text-left'}>
                        <div className="text-sm font-semibold text-blue-600 dark:text-blue-400 mb-1">{achievement.year}</div>
                        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">{achievement.title}</h3>
                        <p className="text-gray-600 dark:text-gray-300 text-sm">{achievement.description}</p>
                      </div>
                    </div>
                  </div>
                  <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-blue-500 rounded-full border-4 border-white dark:border-gray-800"></div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Connect Section */}
        <div className="bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-3xl p-12">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-6">
              Let's Connect
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              I'm always open to discussing new opportunities, collaborations, or just having a conversation about technology and faith.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <a href="https://x.com/emmachuka" target="_blank" rel="noopener noreferrer" className="group p-6 bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center mb-4 group-hover:bg-blue-200 dark:group-hover:bg-blue-800/50 transition-colors">
                <Twitter className="w-6 h-6 text-blue-500" />
              </div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">X (Twitter)</h3>
              <p className="text-sm text-gray-600 dark:text-gray-300 mb-3">@emmachuka</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">Follow for daily insights</p>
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
