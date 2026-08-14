'use client';

import { m } from 'framer-motion';
import { experience } from '@/data/experience';

interface ExperienceSectionProps {
  /** Render the heading as the page's <h1> when this section is the standalone /experience page. */
  standalone?: boolean;
}

export default function ExperienceSection({ standalone = false }: ExperienceSectionProps) {
  const Heading = standalone ? 'h1' : 'h2';

  return (
    <section id="experience" className="py-24 bg-surface-0 border-t border-line">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <m.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 max-w-2xl"
        >
          <p className="font-mono text-xs text-signal tracking-widest uppercase mb-4">
            03 — Experience
          </p>
          <Heading className="text-4xl md:text-5xl font-bold text-ink mb-4 tracking-tight">
            Professional Experience
          </Heading>
          <p className="text-ink-muted text-lg leading-relaxed">
            15+ years across IT operations, application development, and cybersecurity — the
            last 4+ years focused on SOC and security operations.
          </p>
        </m.div>

        {/* Timeline */}
        <div className="max-w-4xl relative">
          <div className="absolute left-0 top-2 bottom-2 w-px bg-line" />

          <div className="space-y-10">
            {experience.map((exp, index) => (
              <m.div
                key={exp.title + exp.company}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="relative pl-8"
              >
                {/* Tick mark */}
                <div
                  className={`absolute left-0 top-2 -translate-x-1/2 w-2.5 h-2.5 ${
                    exp.current ? 'bg-signal' : 'bg-line-strong'
                  }`}
                />

                <div className="group p-6 bg-surface-1 border border-line rounded-lg hover:border-line-strong transition-colors duration-300">
                  <div className="flex flex-wrap items-center gap-3 mb-3">
                    <span className="font-mono text-xs text-ink-muted px-2.5 py-1 border border-line rounded">
                      {exp.period}
                    </span>
                    {exp.current && (
                      <span className="font-mono text-xs text-signal px-2.5 py-1 border border-signal/40 rounded">
                        Current
                      </span>
                    )}
                  </div>

                  <h3 className="text-xl font-semibold text-ink mb-1">{exp.title}</h3>
                  <p className="font-mono text-sm text-ink-muted mb-4">
                    {exp.company} · {exp.location}
                  </p>

                  <p className="text-ink-muted leading-relaxed mb-4">{exp.description}</p>

                  {exp.achievements && exp.achievements.length > 0 && (
                    <ul className="space-y-2 pt-4 border-t border-line">
                      {exp.achievements.map((achievement) => (
                        <li key={achievement} className="flex items-start gap-2 text-sm text-ink-muted">
                          <span className="text-signal mt-1">—</span>
                          <span>{achievement}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </m.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
