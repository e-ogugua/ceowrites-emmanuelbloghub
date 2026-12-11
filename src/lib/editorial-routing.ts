import type { Metadata } from 'next';

export const SITE_ORIGIN = 'https://ceowrites-emmanuel-blog-hub.vercel.app';
export const POSTS_PER_PAGE = 9;
export type Query = Record<string, string | string[] | undefined>;

export function postPath(slug: string) {
  return `/blog/${encodeURIComponent(slug)}`;
}

export function editorialMetadata(title: string, description: string, path: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, siteName: 'CEO Writes', type: 'website', images: ['/og-image.jpg'] },
    twitter: { card: 'summary_large_image', title, description, images: ['/og-image.jpg'] },
  };
}

function first(value?: Query[string]): string {
  return (Array.isArray(value) ? value[0] : value)?.trim() ?? '';
}

const inquiries = new Set([
  'general', 'project', 'consulting', 'speaking', 'advertising',
  'partnership', 'affiliate', 'newsletter', 'media-kit', 'other',
]);

export function contactInquiry(query: Query): string {
  for (const value of [query.inquiry, query.service]) {
    const normalized = first(value).toLowerCase().replace(/\s+/g, '-');
    if (inquiries.has(normalized)) return normalized;
  }
  return '';
}

interface SearchablePost {
  title: string;
  excerpt: string;
  content: string;
  categories: string[];
}

export function blogView<T extends SearchablePost>(posts: T[], categories: string[], query: Query) {
  const searchQuery = first(query.q).slice(0, 120);
  const rawCategory = first(query.category).toLowerCase();
  const requestedCategory = rawCategory === 'business strategy' ? 'business' : rawCategory;
  const categoryFilter = categories.find(category => category.toLowerCase() === requestedCategory) ?? '';
  const rawPage = first(query.page);
  const numericPage = /^[1-9]\d*$/.test(rawPage) ? Number(rawPage) : 1;
  const requestedPage = Number.isSafeInteger(numericPage) ? numericPage : 1;
  const term = searchQuery.toLowerCase();
  const filtered = posts.filter(post =>
    (!categoryFilter || post.categories.includes(categoryFilter)) &&
    (!term || [post.title, post.excerpt, post.content].some(field => field.toLowerCase().includes(term)))
  );
  const totalPages = Math.max(1, Math.ceil(filtered.length / POSTS_PER_PAGE));
  const page = Math.min(requestedPage, totalPages);
  return {
    searchQuery,
    categoryFilter,
    page,
    totalPages,
    paginatedPosts: filtered.slice((page - 1) * POSTS_PER_PAGE, page * POSTS_PER_PAGE),
    canonical: !searchQuery && !categoryFilter && page > 1 ? `/blog?page=${page}` : '/blog',
  };
}
