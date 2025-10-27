import Link from 'next/link';
import { FaTwitter, FaGithub, FaLinkedin, FaEnvelope, FaPhone } from 'react-icons/fa';

export function Footer() {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800">
      <div className="max-w-7xl mx-auto px-6 py-12 lg:px-8">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* About Section */}
          <div className="md:col-span-2">
            <h3 className="text-lg sm:text-xl font-semibold text-gray-900 dark:text-white mb-4">Emmanuel Ogugua</h3>
            <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base leading-relaxed">
              Full-stack developer and tech enthusiast passionate about building innovative solutions and sharing knowledge with the community.
            </p>
            <div className="mt-4 flex space-x-4">
              <a 
                href="https://x.com/emmachuka" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-lg p-3 text-gray-400 hover:text-blue-400 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                aria-label="X (formerly Twitter)"
              >
                <FaTwitter className="h-5 w-5" />
              </a>
              <a 
                href="https://github.com/e-ogugua" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-lg p-3 text-gray-400 hover:text-gray-700 dark:hover:text-white transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2"
                aria-label="GitHub"
              >
                <FaGithub className="h-5 w-5" />
              </a>
              <a 
                href="https://www.linkedin.com/in/emmanuelogugua" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-lg p-3 text-gray-400 hover:text-blue-600 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                aria-label="LinkedIn"
              >
                <FaLinkedin className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg sm:text-xl font-semibold text-gray-900 dark:text-white mb-4">Quick Links</h3>
            <ul className="space-y-3">
              <li>
                <Link 
                  href="/" 
                  className="inline-flex items-center justify-center rounded-lg px-3 py-2 text-sm sm:text-base text-gray-600 hover:text-indigo-600 dark:text-gray-300 dark:hover:text-indigo-400 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link 
                  href="/blog" 
                  className="inline-flex items-center justify-center rounded-lg px-3 py-2 text-sm sm:text-base text-gray-600 hover:text-indigo-600 dark:text-gray-300 dark:hover:text-indigo-400 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
                >
                  Blog
                </Link>
              </li>
              <li>
                <Link 
                  href="/about" 
                  className="inline-flex items-center justify-center rounded-lg px-3 py-2 text-sm sm:text-base text-gray-600 hover:text-indigo-600 dark:text-gray-300 dark:hover:text-indigo-400 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
                >
                  About
                </Link>
              </li>
              <li>
                <Link 
                  href="/contact" 
                  className="inline-flex items-center justify-center rounded-lg px-3 py-2 text-sm sm:text-base text-gray-600 hover:text-indigo-600 dark:text-gray-300 dark:hover:text-indigo-400 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg sm:text-xl font-semibold text-gray-900 dark:text-white mb-4">Get in Touch</h3>
            <ul className="space-y-3">
              <li className="flex items-start">
                <FaEnvelope className="h-4 w-4 text-indigo-600 dark:text-indigo-400 mt-1 mr-2 flex-shrink-0" />
                <a 
                  href="mailto:emmachuka@gmail.com" 
                  className="inline-flex items-center justify-center rounded-lg px-3 py-2 text-sm sm:text-base text-gray-600 hover:text-indigo-600 dark:text-gray-300 dark:hover:text-indigo-400 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
                >
                  emmachuka@gmail.com
                </a>
              </li>
              <li className="flex items-start">
                <FaPhone className="h-4 w-4 text-indigo-600 dark:text-indigo-400 mt-1 mr-2 flex-shrink-0" />
                <a 
                  href="tel:+2348064508595" 
                  className="inline-flex items-center justify-center rounded-lg px-3 py-2 text-sm sm:text-base text-gray-600 hover:text-indigo-600 dark:text-gray-300 dark:hover:text-indigo-400 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
                >
                  +234 806 450 8595
                </a>
              </li>
              <li className="flex items-start">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-indigo-600 dark:text-indigo-400 mt-1 mr-2 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span className="text-gray-600 dark:text-gray-300 text-sm sm:text-base">
                  Enugu, Nigeria
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright and Legal */}
        <div className="border-t border-gray-200 dark:border-gray-700 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-gray-500 dark:text-gray-400 text-center md:text-left mb-4 md:mb-0">
            &copy; {currentYear} Emmanuel Ogugua. All rights reserved.
          </p>
          <div className="flex flex-wrap gap-4 justify-center md:justify-end">
            <Link
              href="/privacy"
              className="inline-flex items-center justify-center rounded-lg px-3 py-2 text-sm text-gray-500 hover:text-indigo-600 dark:text-gray-400 dark:hover:text-indigo-400 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="inline-flex items-center justify-center rounded-lg px-3 py-2 text-sm text-gray-500 hover:text-indigo-600 dark:text-gray-400 dark:hover:text-indigo-400 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
            >
              Terms of Service
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-lg px-3 py-2 text-sm text-gray-500 hover:text-indigo-600 dark:text-gray-400 dark:hover:text-indigo-400 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
            >
              Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
