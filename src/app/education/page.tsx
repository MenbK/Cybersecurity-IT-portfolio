'use client';

import { Header, FloatingNav } from '@/components/layout';
import { Education as EducationSection } from '@/components/pages';

export default function EducationPage() {
  return (
    <main className="relative min-h-screen bg-surface-0 grid-texture pt-16">
      <Header />
      <FloatingNav />
      <EducationSection standalone />
    </main>
  );
}
