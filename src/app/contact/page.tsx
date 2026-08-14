'use client';

import { Header, FloatingNav } from '@/components/layout';
import { Contact as ContactSection } from '@/components/pages';

export default function ContactPage() {
  return (
    <main className="relative min-h-screen bg-surface-0 grid-texture pt-16">
      <Header />
      <FloatingNav />
      <ContactSection standalone />
    </main>
  );
}
