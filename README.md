# CEO Writes - Personal Publishing Platform

A modular personal publishing platform built with Next.js 15, designed for professional content publishing and portfolio presentation.

**Developed by CEO – Chukwuka Emmanuel Ogugua as part of EmmanuelOS.**

## Project Overview

This platform serves as a professional publishing system for business insights, technology analysis, and portfolio documentation. It provides a structured approach to content management with integrated contact systems and media kit distribution.

## Technical Architecture

### Core Technologies
- **Framework**: Next.js 15 with App Router and Turbopack for development efficiency
- **Styling**: Tailwind CSS with custom design system and dark mode support
- **Content Management**: Markdown processing with gray-matter for structured content
- **Email System**: Nodemailer with SMTP integration for contact forms
- **Deployment**: Vercel platform for performance and automatic deployments
- **Analytics**: Vercel Analytics for performance monitoring

### Design Decisions

#### Markdown + Gray-matter Rationale
The platform uses Markdown as the primary content format combined with gray-matter for frontmatter processing because:
- **Universal compatibility**: Markdown is widely supported across platforms and tools
- **Developer experience**: Easy to write and maintain without specialized editors
- **Version control friendly**: Plain text format integrates seamlessly with git
- **Structured metadata**: Gray-matter provides clean separation of content and metadata
- **Performance**: Static generation possible with minimal processing overhead

#### Vercel Deployment Rationale
Vercel was selected as the deployment platform for the following technical reasons:
- **Performance optimization**: Global CDN and edge computing capabilities
- **Developer experience**: Seamless integration with Next.js and automatic deployments
- **Analytics integration**: Built-in performance monitoring and analytics
- **Scalability**: Automatic scaling based on traffic patterns
- **Security**: Managed SSL certificates and security headers
- **Preview deployments**: Branch-based preview environments for testing

#### Turbopack Rationale
Turbopack is used for development builds to improve the development workflow:
- **Fast refresh**: Incremental compilation for rapid development cycles
- **Build performance**: Significantly faster than traditional bundlers
- **Developer productivity**: Reduced time between code changes and preview
- **Resource efficiency**: Lower memory usage during development
- **Future compatibility**: Next.js recommended bundler with long-term support

## Project Structure

```
src/
├── app/                    # Next.js App Router pages and API routes
│   ├── about/             # About page implementation
│   ├── api/               # API endpoints for contact forms and data
│   ├── blog/              # Blog post pages and listing
│   ├── contact/           # Contact form implementation
│   ├── media-kit/         # Media kit download page
│   ├── sitemap.xml/       # Dynamic sitemap generation
│   ├── globals.css        # Global styles and CSS variables
│   ├── layout.tsx         # Root layout component
│   ├── not-found.tsx      # 404 error page
│   └── page.tsx           # Homepage implementation
├── components/            # Reusable React components
│   ├── blog/              # Blog-specific components (cards, content, etc.)
│   ├── contact/           # Contact form and related components
│   ├── layout/            # Layout components (header, footer, navigation)
│   └── ui/                # Base UI components (forms, toggles, etc.)
├── lib/                   # Utility functions and business logic
│   ├── api.ts             # Data fetching and API utilities
│   ├── markdown.ts        # Markdown processing utilities
│   ├── post-images.ts     # Image mapping and optimization
│   └── utils.ts           # General utility functions
├── data/                  # Static data and content
│   ├── blog-posts.json    # Blog post metadata and content
│   └── real-blog-posts.json # Production blog post data
├── types/                 # TypeScript type definitions
│   └── blog.ts            # Blog post and content type definitions
└── styles/                # Additional CSS and styling files
```

## Getting Started

### Prerequisites
- Node.js 18.0 or later
- npm or yarn package manager

### Installation

```bash
# Clone the repository
git clone https://github.com/emmanuelogugua/ceo-writes.git
cd ceo-writes

# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build
```

### Development Workflow

The project uses Turbopack for development to provide fast refresh and efficient bundling:

```bash
# Development with Turbopack (recommended)
npm run dev

# Production build with Turbopack
npm run build

# Production server
npm run start
```

## Content Management

### Adding New Blog Posts

Blog posts are managed through JSON data files in `src/data/`. Each post includes:
- Structured metadata (title, excerpt, date, categories, etc.)
- Markdown content with frontmatter support
- Associated image mappings for optimized loading

### Contact System

The platform includes a complete contact system with:
- Email form handling via API routes
- SMTP integration for reliable delivery
- Media kit request processing
- Contact information management

## Performance Optimizations

- **Code splitting**: Dynamic imports for optimal bundle sizes
- **Image optimization**: Next.js Image component with responsive sizing
- **Static generation**: Pre-rendered pages where possible
- **Caching strategies**: Optimized caching for static assets
- **Bundle analysis**: Regular performance monitoring and optimization

## Contributing

Contributions are welcome for technical improvements, bug fixes, and performance enhancements. See [CONTRIBUTING.md](CONTRIBUTING.md) for detailed guidelines.

## License

Content is © 2024 Emmanuel Ogugua. Code is open source under the MIT License.

---

*This project is part of EmmanuelOS, a collection of professional tools and platforms for business and technology publishing.*
