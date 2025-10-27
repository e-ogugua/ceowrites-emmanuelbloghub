import { writeFileSync, mkdirSync, existsSync } from 'fs';
import { join } from 'path';
import { format } from 'date-fns';
import readingTime from 'reading-time';

// Developed by CEO – Chukwuka Emmanuel Ogugua for EmmanuelOS

type Category = 'Business' | 'Faith' | 'Technology' | 'Personal Growth' | 'General';

interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  categories: Category[];
  date: string;
  readingTime: string;
  image: string;
  imageAlt: string;
}

const categories: Category[] = ['Business', 'Faith', 'Technology', 'Personal Growth', 'General'];

const businessTitles = [
  '5 Strategies for Scaling Your Startup in 2024',
  'The Future of Remote Work: What Business Leaders Need to Know',
  'Building a Strong Company Culture in a Digital World',
  'Financial Planning for Entrepreneurs: A Practical Guide',
  'The Art of Negotiation: Tips for Business Success',
  'Sustainable Business Practices That Drive Profit',
];

const faithTitles = [
  'Finding Peace in Uncertain Times',
  'The Power of Prayer in Daily Life',
  'Balancing Faith and Work: A Modern Challenge',
  'Lessons from Biblical Leaders for Today\'s World',
  'The Role of Faith in Personal Growth',
  'Building a Faith-Based Community in a Digital Age',
];

const techTitles = [
  'The Rise of AI: What It Means for the Future',
  'Getting Started with Web3 Development',
  'The Evolution of JavaScript Frameworks',
  'Cybersecurity Best Practices for Small Businesses',
  'The Impact of 5G on Mobile Development',
  'Building Accessible Web Applications',
];

const personalGrowthTitles = [
  'The Science of Habit Formation',
  'Mindfulness Techniques for Busy Professionals',
  'Overcoming Imposter Syndrome',
  'The Power of Morning Routines',
  'Building Resilience in Challenging Times',
  'The Art of Saying No',
];

const generalTitles = [
  'My Journey as an Entrepreneur',
  'Lessons Learned from a Decade in Tech',
  'The Books That Shaped My Thinking',
  'Balancing Work, Life, and Everything In Between',
  'The Importance of Continuous Learning',
  'Reflections on Leadership and Growth',
];

const titleMap: Record<Category, string[]> = {
  'Business': businessTitles,
  'Faith': faithTitles,
  'Technology': techTitles,
  'Personal Growth': personalGrowthTitles,
  'General': generalTitles,
};

const loremIpsum = [
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
  'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
  'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.',
  'Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
  'Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium.',
  'Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt.',
  'Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit, sed quia non numquam eius modi tempora incidunt ut labore et dolore magnam aliquam quaerat voluptatem.',
];

function generateContent(paragraphs: number = 5): string {
  return Array(paragraphs).fill(0)
    .map(() => loremIpsum[Math.floor(Math.random() * loremIpsum.length)])
    .join('\n\n');
}

function generateExcerpt(): string {
  return loremIpsum[Math.floor(Math.random() * loremIpsum.length)];
}

function generateBlogPost(category: Category, title: string): BlogPost {
  const slug = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');

  const content = generateContent(8 + Math.floor(Math.random() * 5));
  
  return {
    slug,
    title,
    excerpt: generateExcerpt(),
    content,
    categories: [category],
    date: format(
      new Date(2024, Math.floor(Math.random() * 12), Math.floor(Math.random() * 28) + 1),
      'yyyy-MM-dd'
    ),
    readingTime: readingTime(content).text,
    image: `/images/blog-${Math.floor(Math.random() * 5) + 1}.jpg`,
    imageAlt: `Image for ${title}`,
  };
}

function generateAllPosts(): BlogPost[] {
  const posts: BlogPost[] = [];
  
  categories.forEach(category => {
    const categoryTitles = titleMap[category];
    categoryTitles.forEach(title => {
      posts.push(generateBlogPost(category, title));
    });
  });

  // Add a few posts with multiple categories
  for (let i = 0; i < 5; i++) {
    const category1 = categories[Math.floor(Math.random() * categories.length)];
    let category2 = categories[Math.floor(Math.random() * categories.length)];
    while (category2 === category1) {
      category2 = categories[Math.floor(Math.random() * categories.length)];
    }
    
    const title = `The Intersection of ${category1} and ${category2}`;
    const post = generateBlogPost(category1, title);
    post.categories.push(category2);
    posts.push(post);
  }

  return posts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

function savePosts(posts: BlogPost[]) {
  const outputDir = join(process.cwd(), 'src/data');
  if (!existsSync(outputDir)) {
    mkdirSync(outputDir, { recursive: true });
  }
  
  const outputPath = join(outputDir, 'blog-posts.json');
  writeFileSync(outputPath, JSON.stringify(posts, null, 2));
  console.log(`Generated ${posts.length} blog posts at ${outputPath}`);
}

// Generate and save the posts
const allPosts = generateAllPosts();
savePosts(allPosts);
