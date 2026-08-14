import type { Metadata } from 'next';
import { generateSEO } from '@/lib/seo';

export const metadata: Metadata = generateSEO({
  title: 'Education & Certifications',
  description:
    'Education, certifications, and technical skills for Menbere Kibret — Cybersecurity Analyst, including CEH, CSA, ACISO, Microsoft Azure, and Darktrace Cyber AI Security Operations.',
  url: '/education',
  type: 'profile',
  tags: ['education', 'certifications', 'cybersecurity credentials', 'technical skills'],
});

export default function EducationLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
