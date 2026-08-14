'use client';

import { Header, FloatingNav } from '@/components/layout';
import { Work as WorkSection } from '@/components/pages';

export default function WorkPage() {
  return (
    <main className="relative min-h-screen bg-surface-0 grid-texture pt-16">
      <Header />
      <FloatingNav />
      <WorkSection standalone />
    </main>
  );
}
