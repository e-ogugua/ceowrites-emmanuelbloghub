import { markdownToHtml } from '@/lib/markdown';
import SocialShare from './SocialShare';

interface BlogPostContentProps {
  content: string;
  title: string;
  shareUrl: string;
}

export default async function BlogPostContent({ content, title, shareUrl }: BlogPostContentProps) {
  const htmlContent = await markdownToHtml(content);

  return (
    <div className="prose prose-lg dark:prose-invert prose-headings:font-bold prose-headings:text-gray-900 dark:prose-headings:text-white prose-p:text-gray-700 dark:prose-p:text-gray-300 prose-a:text-blue-600 dark:prose-a:text-blue-400 prose-strong:text-gray-900 dark:prose-strong:text-white prose-code:text-pink-600 dark:prose-code:text-pink-400 prose-pre:bg-gray-900 dark:prose-pre:bg-gray-800 max-w-none">
      <div dangerouslySetInnerHTML={{ __html: htmlContent }} />
      <SocialShare title={title} shareUrl={shareUrl} />
    </div>
  );
}
