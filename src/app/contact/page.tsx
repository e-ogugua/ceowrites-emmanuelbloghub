import ContactClient from './ContactClient';
import { contactInquiry, editorialMetadata, type Query } from '@/lib/editorial-routing';

export const metadata = editorialMetadata(
  'Contact Emmanuel Ogugua',
  'Get in touch about consulting, project work, speaking, sponsorships, partnerships or media enquiries.',
  '/contact',
);

export default async function ContactPage({ searchParams }: { searchParams: Promise<Query> }) {
  return <ContactClient inquiry={contactInquiry(await searchParams ?? {})} />;
}
