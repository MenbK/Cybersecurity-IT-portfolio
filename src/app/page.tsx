import type { Metadata } from 'next';
import dynamic from 'next/dynamic';
import { Header, FloatingNav } from '@/components/layout';
import HomeSection from '@/components/home/Home';
import { generateSEO } from '@/lib/seo';
import { siteConfig } from '@/config/site.config';

// Dynamic imports for below-the-fold content — each section owns its own
// <section id="..."> landmark, matched by NAV_ITEMS ids in navigation.ts.
const WorkSection = dynamic(() => import('@/components/pages/Work'));
const ExperienceSection = dynamic(() => import('@/components/pages/Experience'));
const EducationSection = dynamic(() => import('@/components/pages/Education'));
const ContactSection = dynamic(() => import('@/components/pages/Contact'));

export const metadata: Metadata = generateSEO({
  title: siteConfig.seo.title,
  description: siteConfig.seo.description,
  url: '/',
  type: 'profile',
  tags: [...siteConfig.expertise],
});

export default function Home() {
  return (
    <main className="relative min-h-screen bg-surface-0">
      <Header />
      <FloatingNav />

      <HomeSection />
      <WorkSection />
      <ExperienceSection />
      <EducationSection />
      <ContactSection />
    </main>
  );
}
