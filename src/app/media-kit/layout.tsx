import { editorialMetadata } from '@/lib/editorial-routing';
import type { ReactNode } from 'react';

export const metadata = editorialMetadata(
  'Media Kit',
  'Explore editorial partnerships, sponsorships and media enquiries for CEO Writes.',
  '/media-kit',
);

export default function MediaKitLayout({ children }: { children: ReactNode }) {
  return children;
}
