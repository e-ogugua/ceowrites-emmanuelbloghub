import { ErrorBoundary } from '@/components/ui/ErrorBoundary';
import './globals.css';
import type { Metadata, Viewport } from 'next';
import '@fontsource-variable/inter';
import { ThemeProvider } from '@/components/layout/ThemeProvider';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { cn } from '@/lib/utils';
import { SITE_ORIGIN } from '@/lib/editorial-routing';

// Developed by CEO – Chukwuka Emmanuel Ogugua for EmmanuelOS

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
      url: `${SITE_ORIGIN}/about`,
    },
  ],
  creator: 'Emmanuel Ogugua',
  publisher: 'Emmanuel Ogugua',
  metadataBase: new URL(SITE_ORIGIN),
  other: { 'google-adsense-account': 'ca-pub-8263539769782096', 'google-site-verification': 'uWpVAVIC86Jt_Y-HhVpjxyZPlhp7yM28Tf-i4RNDcHY' },
  openGraph: {
    type: 'website',
    locale: 'en_US',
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
    creator: '@emmachuka',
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
      { url: '/logo.svg', sizes: 'any', type: 'image/svg+xml' },
      { url: '/favicon.svg', sizes: '32x32', type: 'image/svg+xml' },
    ],
    apple: [
      { url: '/logo.svg', sizes: '180x180', type: 'image/svg+xml' },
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
        'antialiased',
        'min-h-screen',
        'bg-background',
        'text-foreground',
        'selection:bg-primary/10',
        'selection:text-primary',
        'dark:selection:bg-primary/20',
      )}
    >
      <head>
        <meta name="impact-site-verification" {...{ value: '8da218b2-9f11-4952-8af2-0ad231dc098d' }} />
      </head>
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
          <ErrorBoundary>
            <main className="flex-1 pt-16">
              {children}
            </main>
          </ErrorBoundary>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
