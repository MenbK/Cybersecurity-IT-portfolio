import type { Metadata } from 'next';
import { IBM_Plex_Sans, IBM_Plex_Mono } from 'next/font/google';
import { headers } from 'next/headers';
import './globals.css';
import { generateSEO, generatePersonSchema, generateWebsiteSchema, sanitizeJSON } from '@/lib/seo';
import { LazyMotionWrapper } from '@/components/motion';
import { WebVitalsMonitor } from '@/components/monitoring';
import { siteConfig } from '@/config/site.config';
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/next';

const plexSans = IBM_Plex_Sans({
  weight: ['400', '500', '600', '700'],
  subsets: ['latin'],
  variable: '--font-plex-sans',
});

const plexMono = IBM_Plex_Mono({
  weight: ['400', '500', '600'],
  subsets: ['latin'],
  variable: '--font-plex-mono',
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.urls.base),
  ...generateSEO({
    title: siteConfig.seo.title,
    description: siteConfig.seo.description,
    url: '/',
    type: 'profile',
    tags: [...siteConfig.expertise],
  }),
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Retrieve nonce from middleware headers (only in production)
  const nonce = process.env.NODE_ENV === 'production' 
    ? (await headers()).get('x-nonce') || undefined
    : undefined;
  
  // Generate structured data for SEO
  const personSchema = generatePersonSchema();
  const websiteSchema = generateWebsiteSchema();

  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        {/* Favicon and apple touch icon are generated from src/app/icon.tsx and
            src/app/apple-icon.tsx and injected automatically by Next.js. */}
        <link rel="manifest" href="/site.webmanifest" />
        <meta name="theme-color" content="#0b0d10" />
        
        {/* JSON-LD Structured Data - Sanitized to prevent XSS, with nonce for CSP */}
        <script
          type="application/ld+json"
          {...(nonce && { nonce })}
          dangerouslySetInnerHTML={{ __html: sanitizeJSON(personSchema) }}
        />
        <script
          type="application/ld+json"
          {...(nonce && { nonce })}
          dangerouslySetInnerHTML={{ __html: sanitizeJSON(websiteSchema) }}
        />
      </head>
      <body className={`${plexSans.variable} ${plexMono.variable} font-sans`} suppressHydrationWarning>
        <WebVitalsMonitor />
        <LazyMotionWrapper>
          {children}
        </LazyMotionWrapper>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
