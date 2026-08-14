'use client';

import { Header, FloatingNav } from '@/components/layout';
import { m } from 'framer-motion';
import { ShieldCheck, KeyRound, Terminal, FileText, ArrowRight } from 'lucide-react';
import Link from 'next/link';

const focusAreas = [
  {
    icon: ShieldCheck,
    title: 'Security Operations & SIEM',
    description:
      'Monitoring and administering SIEM/SOC platforms, running vulnerability assessments and attack-surface analysis against the MITRE ATT&CK framework, and supporting incident response.',
  },
  {
    icon: KeyRound,
    title: 'Identity & Infrastructure',
    description:
      'Administering Active Directory, Identity and Access Management (IAM), and Privileged Access Management (PAM), and hardening Windows and Linux server environments.',
  },
  {
    icon: Terminal,
    title: 'Security Automation',
    description:
      'Writing Python and Bash automation for recurring security scanning, and building integrations — like routing SIEM alerts into Slack — that reduce manual effort.',
  },
  {
    icon: FileText,
    title: 'Governance & Documentation',
    description:
      'Developing NIST-aligned policy, procedures, and risk-management documentation, plus technical reports, SOPs, and RFP/RFQ/RFI submissions.',
  },
];

export default function AboutPage() {
  return (
    <main className="relative min-h-screen bg-surface-0 grid-texture">
      <Header />
      <FloatingNav />

      <section className="pt-32 pb-20">
        <div className="container mx-auto px-6">
          {/* Header */}
          <m.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-16"
          >
            <div className="flex flex-col md:flex-row items-start md:items-center gap-8 mb-8">
              {/* Identity Mark */}
              <m.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 }}
                className="relative shrink-0"
              >
                <div className="w-28 h-28 rounded-lg border-2 border-signal/60 bg-surface-1 flex items-center justify-center">
                  <span className="font-mono text-3xl font-bold text-ink tracking-tight">MK</span>
                </div>
              </m.div>

              {/* Header Content */}
              <div className="flex-1">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-surface-1 border border-line rounded-full mb-4">
                  <span className="w-2 h-2 bg-signal rounded-full" />
                  <span className="text-sm text-ink-muted font-mono">
                    Cybersecurity Analyst · Toronto, ON
                  </span>
                </div>

                <h1 className="text-5xl md:text-6xl font-bold text-ink mb-4 tracking-tight">
                  About
                </h1>

                <p className="text-xl text-ink-muted leading-relaxed max-w-2xl">
                  15+ years of progressive IT and cybersecurity experience, with 4+ years
                  specialized in SOC operations, SIEM monitoring, and incident response.
                </p>
              </div>
            </div>
          </m.div>

          {/* Main Content */}
          <div className="max-w-4xl">
            {/* Background */}
            <m.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-16"
            >
              <p className="font-mono text-xs text-signal tracking-widest uppercase mb-4">
                01 — Background
              </p>
              <div className="space-y-4 text-ink-muted leading-relaxed border-l border-line pl-6">
                <p>
                  My path into cybersecurity runs through the rest of IT. I started as an IT
                  lecturer and systems developer in Ethiopia (2010–2018), designing SDLC-based
                  enterprise applications and administering Oracle and SQL Server databases while
                  teaching programming, software engineering, and database management.
                </p>
                <p>
                  From 2018–2020 I moved into cybersecurity policy and strategy work, leading
                  assessments that supported SOC implementation projects and developing
                  NIST-aligned security policies, procedures, and risk-management documentation.
                  From 2020–2022 I served as an IT &amp; GIS Administrative Officer with the
                  United Nations in East Africa, supporting UN IT systems and running biannual
                  Operational Readiness Assessments.
                </p>
                <p>
                  In 2023 I completed a cybersecurity consulting internship applying the
                  Darktrace Cyber AI platform to threat detection and incident triage, and joined
                  Interface Technologies in Toronto as a Cybersecurity Analyst, where I now
                  monitor SIEM/SOC platforms, run MITRE ATT&amp;CK-based vulnerability
                  assessments, administer Active Directory/IAM/PAM, and build security automation.
                </p>
              </div>
            </m.div>

            {/* Focus Areas */}
            <m.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-16"
            >
              <p className="font-mono text-xs text-signal tracking-widest uppercase mb-6">
                02 — Areas of Focus
              </p>
              <div className="grid md:grid-cols-2 gap-4">
                {focusAreas.map((area) => (
                  <div
                    key={area.title}
                    className="p-6 bg-surface-1 border border-line rounded-lg hover:border-line-strong transition-colors duration-300"
                  >
                    <area.icon className="text-signal mb-4" size={26} strokeWidth={1.75} />
                    <h3 className="text-lg font-semibold text-ink mb-2">{area.title}</h3>
                    <p className="text-sm text-ink-muted leading-relaxed">{area.description}</p>
                  </div>
                ))}
              </div>
            </m.div>

            {/* CTA Section */}
            <m.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="grid md:grid-cols-2 gap-4"
            >
              <Link
                href="/work"
                className="group p-6 bg-surface-1 border border-line rounded-lg hover:border-signal/50 transition-all duration-300"
              >
                <h3 className="text-xl font-semibold text-ink mb-2">Selected Work</h3>
                <p className="text-ink-muted text-sm mb-4">
                  Automation, SIEM integrations, and SOC-implementation work.
                </p>
                <div className="inline-flex items-center gap-2 text-signal group-hover:gap-3 transition-all">
                  <span className="font-mono text-sm">View work</span>
                  <ArrowRight size={16} />
                </div>
              </Link>

              <Link
                href="/contact"
                className="group p-6 bg-surface-1 border border-line rounded-lg hover:border-signal/50 transition-all duration-300"
              >
                <h3 className="text-xl font-semibold text-ink mb-2">Get in Touch</h3>
                <p className="text-ink-muted text-sm mb-4">
                  Open to SOC, security operations, and hybrid IT/security roles.
                </p>
                <div className="inline-flex items-center gap-2 text-signal group-hover:gap-3 transition-all">
                  <span className="font-mono text-sm">Contact</span>
                  <ArrowRight size={16} />
                </div>
              </Link>
            </m.div>
          </div>
        </div>
      </section>
    </main>
  );
}
