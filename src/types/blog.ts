export type Category = 
  | 'Business' 
  | 'Faith' 
  | 'Technology' 
  | 'Personal Growth' 
  | 'Entrepreneurship' 
  | 'Startups' 
  | 'AI' 
  | 'Africa' 
  | 'Leadership' 
  | 'General';

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  categories: Category[];
  date: string;
  readingTime: string;
  image: string;
  imageAlt: string;
  author?: {
    name: string;
    role?: string;
    imageUrl?: string;
  };
  featured?: boolean;
}

export interface BlogPostCardProps {
  post: BlogPost;
  className?: string;
}

export interface BlogPostListProps {
  posts: BlogPost[];
  title?: string;
  showCategories?: boolean;
}

export interface CategoryFilterProps {
  categories: Category[];
  selectedCategory: Category | 'All';
  onSelectCategory: (category: Category | 'All') => void;
}
