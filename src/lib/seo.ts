import type { Metadata } from 'next';
import { siteConfig } from '@/config/site.config';
import { socialConfig } from '@/config/social.config';

interface SEOConfig {
  title: string;
  description: string;
  url?: string;
  image?: string;
  type?: 'website' | 'article' | 'profile';
  publishedTime?: string;
  author?: string;
  tags?: string[];
}

const authorName = siteConfig.author.name;
const authorHandle = siteConfig.codename || siteConfig.author.codename;
const canonicalUrl = siteConfig.urls.canonical;

const defaultSEO = {
  siteName: siteConfig.name,
  defaultTitle: siteConfig.seo.title,
  defaultDescription: siteConfig.seo.description,
  baseUrl: canonicalUrl,
  defaultImage: siteConfig.defaultImage,
  linkedinUsername: socialConfig.linkedin.username,
  githubUsername: socialConfig.github.username,
  authorName,
  authorHandle,
};

export function generateSEO({
  title,
  description,
  url,
  image,
  type = 'website',
  publishedTime,
  author,
  tags = [],
}: SEOConfig): Metadata {
  const fullTitle = title === defaultSEO.defaultTitle ? title : `${title} | ${defaultSEO.authorName}`;
  const fullUrl = `${defaultSEO.baseUrl}${url || '/'}`;
  const relativeImage = image || defaultSEO.defaultImage;
  const ogImage = relativeImage.startsWith('http') ? relativeImage : `${defaultSEO.baseUrl}${relativeImage}`;

  // Base keywords for all pages
  const baseKeywords = [
    'cybersecurity analyst',
    'security operations',
    'SOC analyst',
    'SIEM',
    'incident response',
    'vulnerability assessment',
    'Active Directory',
    defaultSEO.authorName,
    defaultSEO.authorHandle,
  ];

  const allKeywords = Array.from(new Set([...baseKeywords, ...tags]));

  return {
    title: fullTitle,
    description,
    keywords: allKeywords,
    authors: [{ name: author || defaultSEO.authorName }],
    creator: defaultSEO.authorName,
    publisher: defaultSEO.authorName,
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
    openGraph: {
      type,
      locale: 'en_US',
      url: fullUrl,
      siteName: defaultSEO.siteName,
      title: fullTitle,
      description,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: title,
          type: 'image/jpeg',
        },
      ],
      ...(publishedTime && { publishedTime }),
      ...(author && { authors: [author] }),
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: [ogImage],
    },
    alternates: {
      canonical: fullUrl,
      languages: {
        'en-US': fullUrl,
      },
    },
  };
}

// Schema.org JSON-LD structured data
export function generatePersonSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: defaultSEO.authorName,
    alternateName: defaultSEO.authorHandle,
    url: defaultSEO.baseUrl,
    image: `${defaultSEO.baseUrl}${siteConfig.defaultImage}`,
    sameAs: [
      `https://linkedin.com/in/${defaultSEO.linkedinUsername}`,
      `https://github.com/${defaultSEO.githubUsername}`,
    ],
    jobTitle: siteConfig.author.jobTitle,
    worksFor: {
      '@type': 'Organization',
      name: siteConfig.author.organization,
    },
    knowsAbout: siteConfig.expertise,
    alumniOf: siteConfig.education.map((education) => ({
      '@type': education.type ?? 'EducationalOrganization',
      name: education.name,
    })),
  };
}

export function generateWebsiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: defaultSEO.siteName,
    url: defaultSEO.baseUrl,
    description: defaultSEO.defaultDescription,
    inLanguage: 'en-US',
    author: {
      '@type': 'Person',
      name: defaultSEO.authorName,
      alternateName: defaultSEO.authorHandle,
    },
  };
}

/**
 * Sanitize JSON data to prevent XSS in JSON-LD structured data
 * 
 * This function escapes dangerous HTML characters that could be used
 * for XSS attacks when JSON is embedded in HTML <script> tags.
 * 
 * @param data - Any JSON-serializable data
 * @returns Safely escaped JSON string
 * 
 * @example
 * ```tsx
 * <script
 *   type="application/ld+json"
 *   dangerouslySetInnerHTML={{ __html: sanitizeJSON(schema) }}
 * />
 * ```
 */
export function sanitizeJSON(data: unknown): string {
  return JSON.stringify(data)
    .replace(/</g, '\\u003c')
    .replace(/>/g, '\\u003e')
    .replace(/&/g, '\\u0026')
    .replace(/'/g, '\\u0027')
    .replace(/"/g, '\\u0022');
}

export default defaultSEO;
