import type { Metadata } from 'next';
import { generateSEO } from '@/lib/seo';

export const metadata: Metadata = generateSEO({
  title: 'Contact',
  description:
    'Contact Menbere Kibret, a Toronto-based Cybersecurity Analyst, for SOC/security operations opportunities or professional networking.',
  url: '/contact',
  type: 'website',
  tags: ['contact', 'cybersecurity analyst', 'SOC opportunities', 'professional networking'],
});

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
