import type { Metadata } from 'next';
import { generateSEO } from '@/lib/seo';

export const metadata: Metadata = generateSEO({
  title: 'Selected Work',
  description:
    'Selected security operations work by Menbere Kibret: security scanning automation, SIEM–Slack alert integration, remote SIEM agent deployment, and SOC-implementation and policy development.',
  url: '/work',
  type: 'website',
  tags: ['security automation', 'SIEM integration', 'SOC implementation', 'security operations'],
});

export default function WorkLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
