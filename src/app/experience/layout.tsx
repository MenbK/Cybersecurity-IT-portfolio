import type { Metadata } from 'next';
import { generateSEO } from '@/lib/seo';

export const metadata: Metadata = generateSEO({
  title: 'Professional Experience',
  description:
    '15+ years of professional experience for Menbere Kibret, from IT lecturing and systems development to United Nations IT administration and Cybersecurity Analyst work at Interface Technologies.',
  url: '/experience',
  type: 'profile',
  tags: ['professional experience', 'cybersecurity analyst', 'SOC analyst', 'career history'],
});

export default function ExperienceLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
