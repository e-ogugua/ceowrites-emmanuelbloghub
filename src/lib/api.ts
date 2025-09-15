import { BlogPost, Category } from '@/types/blog';
import blogPostsDataRaw from '@/data/real-blog-posts.json';

// Type assertion for the raw data
interface RawBlogPost extends Omit<BlogPost, 'categories'> {
  categories: string[];
}

// Ensure the blog posts data matches the BlogPost type
const blogPostsData: BlogPost[] = (blogPostsDataRaw as unknown as RawBlogPost[]).map(post => ({
  ...post,
  categories: post.categories.filter((cat): cat is Category => 
    ['Business', 'Faith', 'Technology', 'Personal Growth', 'General'].includes(cat)
  ) as Category[]
}));

export async function getFeaturedPosts(limit: number = 3): Promise<BlogPost[]> {
  // In a real app, this would be an API call
  return blogPostsData
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, limit);
}

export async function getPostsByCategory(category: Category): Promise<BlogPost[]> {
  return blogPostsData.filter(post => 
    post.categories.includes(category)
  ).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export async function getAllPosts(): Promise<BlogPost[]> {
  return [...blogPostsData].sort((a, b) => 
    new Date(b.date).getTime() - new Date(a.date).getTime()
  );
}

export async function getPostBySlug(slug: string): Promise<BlogPost | undefined> {
  return blogPostsData.find(post => post.slug === slug);
}

export function getAllCategories(): Category[] {
  const allCategories = blogPostsData.flatMap(post => post.categories);
  const uniqueCategories = Array.from(new Set(allCategories));
  // Dynamically get all unique categories from the posts
  return Array.from(new Set(blogPostsData.flatMap(post => post.categories)));
}

export function getRelatedPosts(post: BlogPost, limit: number = 3): BlogPost[] {
  const relatedCategories = post.categories;
  
  return blogPostsData
    .filter(p => {
      if (p.slug === post.slug) return false;
      return p.categories.some(cat => 
        relatedCategories.includes(cat as Category)
      );
    })
    .sort((a, b) => {
      // Sort by number of matching categories, then by date
      const aMatches = a.categories.filter(cat => 
        relatedCategories.includes(cat as Category)
      ).length;
      
      const bMatches = b.categories.filter(cat => 
        relatedCategories.includes(cat as Category)
      ).length;
      
      if (bMatches !== aMatches) {
        return bMatches - aMatches;
      }
      
      return new Date(b.date).getTime() - new Date(a.date).getTime();
    })
    .slice(0, limit);
}
