'use client';

import { m } from 'framer-motion';
import { Mail, Linkedin, Github, ExternalLink, Download } from 'lucide-react';
import { socialConfig } from '@/config/social.config';

interface ContactSectionProps {
  /** Render the heading as the page's <h1> when this section is the standalone /contact page. */
  standalone?: boolean;
}

interface ContactMethod {
  name: string;
  icon: React.ReactNode;
  href: string;
  description: string;
}

const contactMethods: ContactMethod[] = [
  {
    name: 'LinkedIn',
    icon: <Linkedin size={22} strokeWidth={1.75} />,
    href: socialConfig.linkedin.url,
    description: 'Connect for professional networking',
  },
  {
    name: 'Email',
    icon: <Mail size={22} strokeWidth={1.75} />,
    href: socialConfig.email.url,
    description: socialConfig.email.address,
  },
  {
    name: 'GitHub',
    icon: <Github size={22} strokeWidth={1.75} />,
    href: socialConfig.github.url,
    description: 'View repositories',
  },
];

export default function ContactSection({ standalone = false }: ContactSectionProps) {
  const Heading = standalone ? 'h1' : 'h2';

  return (
    <section id="contact" className="py-24 bg-surface-0 border-t border-line">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl">
          {/* Section Header */}
          <m.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12 max-w-2xl"
          >
            <p className="font-mono text-xs text-signal tracking-widest uppercase mb-4">
              05 — Contact
            </p>
            <Heading className="text-4xl md:text-5xl font-bold text-ink mb-4 tracking-tight">
              Get in Touch
            </Heading>
            <p className="text-ink-muted text-lg leading-relaxed">
              Open to SOC/security operations, security automation, and hybrid IT-security
              roles. Reach out directly, or download the full résumé below.
            </p>
          </m.div>

          {/* Contact Methods */}
          <div className="grid md:grid-cols-3 gap-4 mb-6">
            {contactMethods.map((method, index) => (
              <m.a
                key={method.name}
                href={method.href}
                target={method.href.startsWith('mailto') ? undefined : '_blank'}
                rel={method.href.startsWith('mailto') ? undefined : 'noopener noreferrer'}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                className="group flex flex-col p-6 bg-surface-1 border border-line rounded-lg hover:border-line-strong transition-all duration-300"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="text-signal">{method.icon}</span>
                  <ExternalLink
                    size={14}
                    className="text-ink-faint opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                  />
                </div>
                <h3 className="text-base font-semibold text-ink mb-1">{method.name}</h3>
                <p className="text-ink-muted text-sm">{method.description}</p>
              </m.a>
            ))}
          </div>

          {/* Resume download */}
          <m.a
            href="/resume.pdf"
            download
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="inline-flex items-center gap-3 px-6 py-3 bg-signal text-surface-0 font-semibold rounded-md hover:bg-signal/90 transition-colors duration-300"
          >
            <Download size={18} />
            Download Résumé
          </m.a>
        </div>
      </div>
    </section>
  );
}
