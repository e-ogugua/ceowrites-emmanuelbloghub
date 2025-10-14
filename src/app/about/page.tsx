import Image from 'next/image';
import Link from 'next/link';
import { Mail, Twitter, Github, Linkedin, MapPin, Code, Lightbulb, Users, BookOpen } from 'lucide-react';
import { authorImage } from '@/lib/post-images';

export const metadata = {
  title: 'About Emmanuel Ogugua | Full-Stack Developer & Tech Leader',
  description: 'Learn more about Emmanuel Ogugua - Full-stack developer, tech entrepreneur, and content creator passionate about building innovative solutions and sharing knowledge.',
};

export default function AboutPage() {
  const stats = [
    { value: '8+', label: 'Years Experience' },
    { value: '50+', label: 'Projects Completed' },
    { value: '100%', label: 'Client Satisfaction' },
  ];

  const skills = [
    { name: 'JavaScript/TypeScript', level: 90 },
    { name: 'React/Next.js', level: 90 },
    { name: 'Node.js', level: 85 },
    { name: 'Python', level: 80 },
    { name: 'Cloud Architecture', level: 75 },
    { name: 'DevOps', level: 70 },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-800">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-r from-indigo-600 to-blue-600 text-white">
        <div className="absolute inset-0 bg-[url('/images/grid.svg')] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))]"></div>
        <div className="relative max-w-7xl mx-auto px-4 py-24 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl mb-6">
              Emmanuel Ogugua
            </h1>
            <p className="mx-auto max-w-2xl text-xl text-indigo-100">
              Full-Stack Developer | Tech Entrepreneur | Faith-Driven Leader
            </p>
            <div className="mt-10 flex justify-center space-x-6">
              <a href="https://x.com/emmachuka" target="_blank" rel="noopener noreferrer" className="text-indigo-100 hover:text-white" aria-label="X (formerly Twitter)">
                <Twitter className="h-6 w-6" />
              </a>
              <a href="https://github.com/e-ogugua" target="_blank" rel="noopener noreferrer" className="text-indigo-100 hover:text-white" aria-label="GitHub">
                <Github className="h-6 w-6" />
              </a>
              <a href="https://www.linkedin.com/in/emmanuelogugua" target="_blank" rel="noopener noreferrer" className="text-indigo-100 hover:text-white" aria-label="LinkedIn">
                <Linkedin className="h-6 w-6" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* About Section */}
        <div className="flex flex-col md:flex-row gap-12 items-center mb-20">
          <div className="md:w-2/5">
            <div className="relative aspect-square rounded-2xl overflow-hidden shadow-2xl transform hover:scale-105 transition-transform duration-300">
              <Image
                src="/images/CEO.png"
                alt="Emmanuel Ogugua - Full-Stack Developer"
                fill
                className="object-cover"
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
          </div>
          <div className="md:w-3/5">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">About Me</h2>
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              Hello! I'm Emmanuel Ogugua, a passionate full-stack developer and tech entrepreneur based in Enugu, Nigeria. 
              With over 8 years of experience in the tech industry, I've worked on diverse projects that solve real-world problems.
            </p>
            <div className="mt-8 grid grid-cols-3 gap-4">
              {stats.map((stat, index) => (
                <div key={index} className="p-4 bg-white dark:bg-gray-800 rounded-lg shadow text-center">
                  <p className="text-3xl font-bold text-indigo-600 dark:text-indigo-400">{stat.value}</p>
                  <p className="text-gray-600 dark:text-gray-300">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Skills Section */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-12">My Skills</h2>
          <div className="space-y-6">
            {skills.map((skill, index) => (
              <div key={index}>
                <div className="flex justify-between mb-1">
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{skill.name}</span>
                  <span className="text-sm text-gray-500">{skill.level}%</span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5">
                  <div className="bg-indigo-600 h-2.5 rounded-full" style={{ width: `${skill.level}%` }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Connect Section */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-12">Connect With Me</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <a href="https://x.com/emmachuka" target="_blank" rel="noopener noreferrer" className="flex items-center p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
              <Twitter className="h-6 w-6 text-blue-400 mr-3" />
              <div>
                <p className="font-medium text-gray-900 dark:text-white">X (Twitter)</p>
                <p className="text-sm text-gray-500 dark:text-gray-400">@emmachuka</p>
              </div>
            </a>
            <a href="https://github.com/e-ogugua" target="_blank" rel="noopener noreferrer" className="flex items-center p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
              <Github className="h-6 w-6 text-gray-800 dark:text-gray-200 mr-3" />
              <div>
                <p className="font-medium text-gray-900 dark:text-white">GitHub</p>
                <p className="text-sm text-gray-500 dark:text-gray-400">@e-ogugua</p>
              </div>
            </a>
            <a href="https://linkedin.com/in/emmanuelogugua" target="_blank" rel="noopener noreferrer" className="flex items-center p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
              <Linkedin className="h-6 w-6 text-blue-600 dark:text-blue-400 mr-3" />
              <div>
                <p className="font-medium text-gray-900 dark:text-white">LinkedIn</p>
                <p className="text-sm text-gray-500 dark:text-gray-400">emmanuelogugua</p>
              </div>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
