'use client';

import { m } from 'framer-motion';
import { work } from '@/data/work';

interface WorkSectionProps {
  /** Render the heading as the page's <h1> when this section is the standalone /work page. */
  standalone?: boolean;
}

export default function WorkSection({ standalone = false }: WorkSectionProps) {
  const Heading = standalone ? 'h1' : 'h2';

  return (
    <section id="work" className="py-24 bg-surface-0 border-t border-line">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <m.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 max-w-2xl"
        >
          <p className="font-mono text-xs text-signal tracking-widest uppercase mb-4">
            02 — Selected Work
          </p>
          <Heading className="text-4xl md:text-5xl font-bold text-ink mb-4 tracking-tight">
            Selected Work
          </Heading>
          <p className="text-ink-muted text-lg leading-relaxed">
            Concrete initiatives from day-to-day security operations work — automation, SIEM
            integrations, and SOC-implementation projects.
          </p>
        </m.div>

        {/* Work Grid */}
        <div className="grid md:grid-cols-2 gap-5 max-w-5xl">
          {work.map((item, index) => (
            <m.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="p-6 bg-surface-1 border border-line rounded-lg hover:border-line-strong transition-colors duration-300"
            >
              <div className="flex items-center justify-between gap-3 mb-3">
                <span className="font-mono text-xs text-ink-muted">{item.period}</span>
              </div>

              <h3 className="text-xl font-semibold text-ink mb-1">{item.title}</h3>
              <p className="font-mono text-xs text-signal mb-4">{item.organization}</p>

              <p className="text-ink-muted leading-relaxed mb-5">{item.description}</p>

              <div className="flex flex-wrap gap-2 mb-5">
                {item.tools.map((tool) => (
                  <span
                    key={tool}
                    className="px-2.5 py-1 bg-surface-2 border border-line rounded text-xs font-mono text-ink-muted"
                  >
                    {tool}
                  </span>
                ))}
              </div>

              {item.artifactUrl && (
                <a
                  href={item.artifactUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block font-mono text-xs text-signal hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-signal focus-visible:outline-offset-2 rounded-sm"
                >
                  View project artifacts →
                </a>
              )}
            </m.div>
          ))}
        </div>
      </div>
    </section>
  );
}
