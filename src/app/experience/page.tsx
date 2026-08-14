'use client';

import { Header, FloatingNav } from '@/components/layout';
import { Experience as ExperienceSection } from '@/components/pages';

export default function ExperiencePage() {
  return (
    <main className="relative min-h-screen bg-surface-0 grid-texture pt-16">
      <Header />
      <FloatingNav />
      <ExperienceSection standalone />
    </main>
  );
}
