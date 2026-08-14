import type { Metadata } from 'next';
import { generateSEO } from '@/lib/seo';

export const metadata: Metadata = generateSEO({
  title: 'About',
  description:
    'Menbere Kibret — Cybersecurity Analyst with 15+ years of progressive IT and cybersecurity experience, from IT lecturing and systems development to SOC operations at Interface Technologies.',
  url: '/about',
  type: 'profile',
  tags: ['about', 'cybersecurity analyst', 'SOC operations', 'career background'],
});

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
