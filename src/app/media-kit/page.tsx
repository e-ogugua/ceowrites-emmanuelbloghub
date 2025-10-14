'use client';

import { useState } from 'react';
import { Download, TrendingUp, Users, Eye, DollarSign, Calendar, Mail, Phone, MapPin } from 'lucide-react';
import Image from 'next/image';

export default function MediaKitPage() {
  const [downloadStatus, setDownloadStatus] = useState<'idle' | 'downloading' | 'success'>('idle');

  const handleDownload = async () => {
    setDownloadStatus('downloading');

    // Simulate download delay
    setTimeout(() => {
      setDownloadStatus('success');

      // Create and download media kit
      const mediaKitContent = generateMediaKitContent();
      const blob = new Blob([mediaKitContent], { type: 'application/pdf' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'ceo-writes-media-kit-2025.pdf';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);

      setTimeout(() => setDownloadStatus('idle'), 2000);
    }, 1500);
  };

  const generateMediaKitContent = () => {
    return `
# CEO Writes Media Kit 2025

## Audience Overview
- **Monthly Visitors**: 50,000+
- **Newsletter Subscribers**: 10,000+
- **Social Media Followers**: 15,000+
- **Primary Demographics**: Business professionals, entrepreneurs, tech enthusiasts aged 25-45

## Content Categories
1. **Business Strategy** (35%)
2. **Technology Trends** (25%)
3. **African Innovation** (20%)
4. **Leadership & Personal Growth** (15%)
5. **Industry News** (5%)

## Advertising Opportunities

### Newsletter Sponsorship
- **Weekly Newsletter**: 10,000+ subscribers
- **Open Rate**: 45%
- **Click Rate**: 15%
- **Pricing**: $500/week

### Sponsored Content
- **Blog Posts**: Featured articles with backlinks
- **Monthly Reach**: 50,000+ readers
- **Pricing**: $800/post

### Banner Advertising
- **Sidebar Ads**: 300x250px banners
- **Header/Footer Ads**: Available positions
- **Monthly Impressions**: 100,000+
- **Pricing**: Starting at $300/month

### Speaking Engagements
- **Keynote Speeches**: Business strategy & technology
- **Workshops**: Digital transformation & entrepreneurship
- **Pricing**: Starting at $2,500

## Partnership Opportunities
- **Affiliate Marketing**: 20-30% commission
- **Strategic Partnerships**: Revenue sharing models
- **Content Collaborations**: Guest posts & co-marketing

## Contact Information
**Email**: emmachuka@gmail.com
**Phone**: +234 806 450 8595
**Location**: Enugu, Nigeria

## Demographics
- **Gender**: 60% Male, 40% Female
- **Age**: 25-34 (45%), 35-44 (35%), 45+ (20%)
- **Location**: Nigeria (70%), Other African countries (20%), International (10%)
- **Interests**: Technology, Business, Entrepreneurship, African Innovation

## Success Metrics
- **Average Session Duration**: 4:30 minutes
- **Bounce Rate**: 35%
- **Return Visitor Rate**: 65%
- **Social Shares**: 2,000+ per month

For advertising inquiries, please contact us at emmachuka@gmail.com
    `;
  };

  const stats = [
    { icon: Users, label: 'Monthly Visitors', value: '50,000+', color: 'text-blue-600' },
    { icon: Eye, label: 'Newsletter Subscribers', value: '10,000+', color: 'text-green-600' },
    { icon: TrendingUp, label: 'Social Followers', value: '15,000+', color: 'text-purple-600' },
    { icon: DollarSign, label: 'Avg. Session Time', value: '4:30 min', color: 'text-orange-600' },
  ];

  const opportunities = [
    {
      title: 'Newsletter Sponsorship',
      description: 'Weekly newsletter reaching business professionals',
      pricing: '$500/week',
      reach: '10,000+ subscribers',
      engagement: '45% open rate'
    },
    {
      title: 'Sponsored Content',
      description: 'Featured articles with backlinks and promotion',
      pricing: '$800/post',
      reach: '50,000+ readers',
      engagement: 'High-quality business audience'
    },
    {
      title: 'Banner Advertising',
      description: 'Display ads across all pages and content',
      pricing: '$300/month',
      reach: '100,000+ impressions',
      engagement: 'Strategic placement'
    },
    {
      title: 'Speaking Engagements',
      description: 'Keynote speeches and workshops',
      pricing: '$2,500+',
      reach: 'Live audiences',
      engagement: 'Expert positioning'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-700 text-white py-20 lg:py-32">
        <div className="absolute inset-0 bg-black/20" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Media Kit & Advertising
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto">
            Partner with CEO Writes to reach engaged business professionals and entrepreneurs across Africa and beyond
          </p>
          <button
            onClick={handleDownload}
            disabled={downloadStatus === 'downloading'}
            className={`inline-flex items-center px-8 py-4 bg-white text-blue-600 font-semibold rounded-xl shadow-lg hover:bg-gray-50 transition-all duration-200 transform hover:scale-105 ${
              downloadStatus === 'downloading' ? 'opacity-70 cursor-not-allowed' : ''
            }`}
          >
            {downloadStatus === 'downloading' ? (
              <>
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Downloading...
              </>
            ) : downloadStatus === 'success' ? (
              <>
                <Download className="h-5 w-5 mr-2" />
                Downloaded!
              </>
            ) : (
              <>
                <Download className="h-5 w-5 mr-2" />
                Download Media Kit
              </>
            )}
          </button>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Stats Section */}
        <section className="mb-20">
          <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-12">
            Audience Reach & Engagement
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8 text-center">
                <div className={`inline-flex items-center justify-center w-16 h-16 bg-gray-100 dark:bg-gray-700 rounded-full mb-4`}>
                  <stat.icon className={`h-8 w-8 ${stat.color}`} />
                </div>
                <div className="text-2xl font-bold text-gray-900 dark:text-white mb-2">{stat.value}</div>
                <div className="text-gray-600 dark:text-gray-300">{stat.label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Advertising Opportunities */}
        <section className="mb-20">
          <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-12">
            Advertising Opportunities
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {opportunities.map((opportunity, index) => (
              <div key={index} className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                  {opportunity.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 mb-6">
                  {opportunity.description}
                </p>
                <div className="space-y-2 mb-6">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600 dark:text-gray-400">Pricing:</span>
                    <span className="font-semibold text-green-600">{opportunity.pricing}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600 dark:text-gray-400">Reach:</span>
                    <span className="font-semibold text-blue-600">{opportunity.reach}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600 dark:text-gray-400">Engagement:</span>
                    <span className="font-semibold text-purple-600">{opportunity.engagement}</span>
                  </div>
                </div>
                <button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold py-3 rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-200">
                  Inquire Now
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* Partnership Opportunities */}
        <section className="mb-20">
          <div className="bg-gradient-to-br from-indigo-50 to-blue-50 dark:from-indigo-900/20 dark:to-blue-900/20 rounded-2xl p-12">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                Partnership Opportunities
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
                We're always open to strategic partnerships that benefit our audience and create mutual value
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-indigo-100 dark:bg-indigo-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                  <TrendingUp className="h-8 w-8 text-indigo-600" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">Affiliate Marketing</h3>
                <p className="text-gray-600 dark:text-gray-300 mb-4">
                  Promote relevant tools and services to our engaged audience
                </p>
                <div className="text-sm font-semibold text-indigo-600">20-30% Commission</div>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="h-8 w-8 text-green-600" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">Strategic Partnerships</h3>
                <p className="text-gray-600 dark:text-gray-300 mb-4">
                  Joint ventures and co-marketing opportunities
                </p>
                <div className="text-sm font-semibold text-green-600">Revenue Sharing</div>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-purple-100 dark:bg-purple-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Calendar className="h-8 w-8 text-purple-600" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">Content Collaboration</h3>
                <p className="text-gray-600 dark:text-gray-300 mb-4">
                  Guest posts, interviews, and content partnerships
                </p>
                <div className="text-sm font-semibold text-purple-600">Cross-Promotion</div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Information */}
        <section className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-12">
          <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-12">
            Ready to Get Started?
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                <Mail className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">Email Us</h3>
              <a
                href="mailto:emmachuka@gmail.com"
                className="text-blue-600 hover:text-blue-500 font-medium"
              >
                emmachuka@gmail.com
              </a>
            </div>

            <div>
              <div className="w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                <Phone className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">Call Us</h3>
              <a
                href="tel:+2348064508595"
                className="text-green-600 hover:text-green-500 font-medium"
              >
                +234 806 450 8595
              </a>
            </div>

            <div>
              <div className="w-16 h-16 bg-purple-100 dark:bg-purple-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="h-8 w-8 text-purple-600" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">Location</h3>
              <p className="text-purple-600 font-medium">Enugu, Nigeria</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
