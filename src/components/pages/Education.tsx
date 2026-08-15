'use client';

import { m } from 'framer-motion';
import { GraduationCap, Award } from 'lucide-react';
import { education } from '@/data/education';
import { certifications, recognitions } from '@/data/certifications';
import { skillGroups } from '@/data/skills';

interface EducationSectionProps {
  /** Render the heading as the page's <h1> when this section is the standalone /education page. */
  standalone?: boolean;
}

export default function EducationSection({ standalone = false }: EducationSectionProps) {
  const Heading = standalone ? 'h1' : 'h2';

  return (
    <section id="education" className="py-24 bg-surface-0 border-t border-line">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <m.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 max-w-2xl"
        >
          <p className="font-mono text-xs text-signal tracking-widest uppercase mb-4">
            04 — Education
          </p>
          <Heading className="text-4xl md:text-5xl font-bold text-ink mb-4 tracking-tight">
            Education &amp; Certifications
          </Heading>
        </m.div>

        {/* Education */}
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-6">
            <GraduationCap className="text-signal" size={22} strokeWidth={1.75} />
            <h3 className="text-lg font-semibold text-ink">Education</h3>
          </div>
          <div className="grid md:grid-cols-2 gap-4 max-w-4xl">
            {education.map((item, index) => (
              <m.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="p-5 bg-surface-1 border border-line rounded-lg"
              >
                <div className="flex items-start justify-between gap-3 mb-2">
                  <h4 className="text-base font-semibold text-ink leading-snug">{item.title}</h4>
                  <span className="font-mono text-xs text-ink-muted shrink-0">{item.period}</span>
                </div>
                <p className="text-sm text-ink-muted">
                  {item.organization} · {item.location}
                </p>
              </m.div>
            ))}
          </div>
        </div>

        {/* Certifications */}
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-6">
            <Award className="text-signal" size={22} strokeWidth={1.75} />
            <h3 className="text-lg font-semibold text-ink">Certifications &amp; Recognition</h3>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 max-w-5xl">
            {certifications.map((item, index) => (
              <m.div
                key={item.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="p-5 bg-surface-1 border border-line rounded-lg"
              >
                <h4 className="text-sm font-semibold text-ink mb-1">{item.name}</h4>
                <p className="font-mono text-xs text-ink-muted">{item.issuer}</p>
                {item.credentialUrl && (
                  <a
                    href={item.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block mt-2 font-mono text-xs text-signal hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-signal focus-visible:outline-offset-2 rounded-sm"
                  >
                    Verify credential →
                  </a>
                )}
              </m.div>
            ))}
            {recognitions.map((item) => (
              <div key={item.name} className="p-5 bg-surface-1 border border-line rounded-lg">
                <h4 className="text-sm font-semibold text-ink mb-1">{item.name}</h4>
                <p className="font-mono text-xs text-ink-muted">{item.issuer}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Technical Skills */}
        <div>
          <h3 className="text-lg font-semibold text-ink mb-6">Technical Skills</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl">
            {skillGroups.map((group) => (
              <div key={group.category}>
                <p className="font-mono text-xs text-ink-muted tracking-widest uppercase mb-3">
                  {group.category}
                </p>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="px-2.5 py-1 bg-surface-1 border border-line rounded text-xs text-ink-muted"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
