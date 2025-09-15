import './globals.css';
import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import { ThemeProvider } from '@/components/layout/ThemeProvider';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { cn } from '@/lib/utils';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-sans',
  adjustFontFallback: false,
});

export const metadata: Metadata = {
  title: {
    default: 'CEO Writes',
    template: '%s | CEO Writes',
  },
  description: 'Thoughts and insights on business, technology, faith, and personal growth',
  keywords: [
    'blog', 
    'technology', 
    'business', 
    'faith', 
    'personal growth', 
    'Emmanuel Ogugua',
    'CEO Writes',
    'tech blog',
    'business insights',
    'faith and work',
    'productivity',
  ],
  authors: [
    { 
      name: 'Emmanuel Ogugua',
      url: 'https://ceowrites.com',
    },
  ],
  creator: 'Emmanuel Ogugua',
  publisher: 'Emmanuel Ogugua',
  metadataBase: new URL('https://ceowrites.com'),
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://ceowrites.com',
    siteName: 'CEO Writes',
    title: 'CEO Writes - Emmanuel Blog Hub',
    description: 'Thoughts and insights on business, technology, faith, and personal growth',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'CEO Writes',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'CEO Writes - Emmanuel Blog Hub',
    description: 'Thoughts and insights on business, technology, faith, and personal growth',
    images: ['/og-image.jpg'],
    creator: '@emmanuelogugua',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
    ],
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
  },
  manifest: '/site.webmanifest',
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#0a0a0a' },
  ],
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  colorScheme: 'light dark',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html 
      lang="en" 
      suppressHydrationWarning
      className={cn(
        'scroll-smooth',
        inter.variable,
        'antialiased',
        'min-h-screen',
        'bg-background',
        'text-foreground',
        'selection:bg-primary/10',
        'selection:text-primary',
        'dark:selection:bg-primary/20',
      )}
    >
      <body className={cn(
        'min-h-screen',
        'flex',
        'flex-col',
        'font-sans',
        'antialiased',
        'bg-background',
        'text-foreground',
      )}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <Header />
          <main className="flex-1 pt-16">
            {children}
          </main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
