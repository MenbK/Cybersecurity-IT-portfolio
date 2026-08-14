'use client';

import { m, useReducedMotion } from 'framer-motion';
import { ArrowRight, Download } from 'lucide-react';
import { memo } from 'react';
import { siteConfig } from '@/config/site.config';

interface HomeTranslations {
  badge: string;
  title: string;
  tagline: string;
  description: string;
  cta: string;
}

interface HomeSectionProps {
  translations?: HomeTranslations;
}

const READOUT_STATS = [
  { label: 'IT & cybersecurity experience', value: '15+ yrs' },
  { label: 'Specialized in cybersecurity', value: '4+ yrs' },
  { label: 'Current focus', value: 'SOC / SIEM' },
];

const READOUT_TAGS = ['SIEM', 'EDR', 'MITRE ATT&CK', 'Active Directory', 'IAM / PAM'];

function HomeSection({ translations }: HomeSectionProps) {
  const prefersReducedMotion = useReducedMotion();

  const defaultTranslations: HomeTranslations = {
    badge: 'Cybersecurity Analyst · Interface Technologies',
    title: siteConfig.author.name,
    tagline: siteConfig.author.tagline,
    description: siteConfig.author.description,
    cta: 'View Selected Work',
  };

  const t: HomeTranslations = translations ?? defaultTranslations;

  return (
    <section
      id="home"
      className="min-h-screen flex items-center relative overflow-hidden bg-surface-0 grid-texture pt-24 pb-16"
    >
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-[1.15fr_0.85fr] gap-16 items-center">
          {/* Left Content */}
          <div>
            {/* Badge */}
            <m.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-2 bg-surface-1 border border-line rounded-full mb-8"
            >
              <span
                className={`w-2 h-2 rounded-full bg-signal ${prefersReducedMotion ? '' : 'animate-pulse'}`}
              />
              <span className="text-sm text-ink-muted font-mono">{t.badge}</span>
            </m.div>

            {/* Main Title */}
            <m.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-5xl md:text-6xl font-bold mb-4 text-ink tracking-tight"
            >
              {t.title}
            </m.h1>

            {/* Tagline */}
            <m.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-xl text-signal font-mono mb-6 leading-relaxed"
            >
              {t.tagline}
            </m.p>

            {/* Description */}
            <m.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="text-lg text-ink-muted mb-10 leading-relaxed max-w-2xl"
            >
              {t.description}
            </m.p>

            {/* CTAs */}
            <m.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex flex-wrap items-center gap-4"
            >
              <a
                href="#work"
                className="inline-flex items-center gap-3 px-6 py-3 bg-signal text-surface-0 font-semibold rounded-md hover:bg-signal/90 transition-colors duration-300 group"
              >
                {t.cta}
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="/resume.pdf"
                download
                className="inline-flex items-center gap-3 px-6 py-3 border border-line text-ink-muted hover:text-ink hover:border-line-strong font-medium rounded-md transition-colors duration-300"
              >
                <Download size={18} />
                Download Résumé
              </a>
            </m.div>
          </div>

          {/* Right: Status Readout Panel */}
          <m.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="hidden lg:block"
          >
            <div className="border border-line bg-surface-1 rounded-lg overflow-hidden">
              <div className="flex items-center justify-between px-5 py-3 border-b border-line">
                <span className="font-mono text-xs text-ink-muted tracking-widest uppercase">
                  Profile Status
                </span>
                <span className="flex items-center gap-2 text-xs font-mono text-signal">
                  <span
                    className={`w-1.5 h-1.5 rounded-full bg-signal ${prefersReducedMotion ? '' : 'animate-pulse'}`}
                  />
                  Active
                </span>
              </div>

              <div className="divide-y divide-line">
                {READOUT_STATS.map((stat) => (
                  <div key={stat.label} className="flex items-center justify-between px-5 py-4">
                    <span className="text-sm text-ink-muted">{stat.label}</span>
                    <span className="font-mono text-sm text-ink">{stat.value}</span>
                  </div>
                ))}
              </div>

              <div className="px-5 py-4 border-t border-line">
                <span className="font-mono text-xs text-ink-muted tracking-widest uppercase block mb-3">
                  Working with
                </span>
                <div className="flex flex-wrap gap-2">
                  {READOUT_TAGS.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 bg-surface-2 border border-line rounded text-xs font-mono text-ink-muted"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </m.div>
        </div>
      </div>
    </section>
  );
}

// Performance: Export memoized component to prevent unnecessary re-renders
export default memo(HomeSection);
