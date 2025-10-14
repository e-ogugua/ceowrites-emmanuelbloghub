import { marked } from 'marked';

// Configure marked options for better rendering
marked.setOptions({
  breaks: true,
  gfm: true,
});

export async function markdownToHtml(markdown: string): Promise<string> {
  return await marked(markdown);
}
