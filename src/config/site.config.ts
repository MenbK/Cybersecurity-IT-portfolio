/**
 * Site Configuration
 *
 * Central configuration for site-wide metadata, branding, and URLs.
 * Sourced from Resume.pdf — see PROJECT_CONTEXT.md.
 */

export const siteConfig = {
  /**
   * Site identity and branding
   */
  name: 'Menbere Kibret — Cybersecurity Analyst',
  codename: 'menberekibret',
  author: {
    name: 'Menbere Kibret',
    codename: 'menberekibret',
    jobTitle: 'Cybersecurity Analyst',
    tagline: 'SOC, SIEM & security operations — 15+ years in IT, 4+ years specialized in cybersecurity.',
    description:
      'Cybersecurity Analyst at Interface Technologies in Toronto, monitoring SIEM and SOC platforms, running vulnerability assessments against the MITRE ATT&CK framework, and administering Active Directory, IAM, and PAM. 15+ years of progressive IT and cybersecurity experience across security operations, systems administration, and security automation.',
    organization: 'Interface Technologies',
  },

  /**
   * Site URLs and domains
   * Placeholder until a production domain is chosen — see FUTURE_IMPLEMENTATIONS.md.
   */
  urls: {
    base: 'https://menberekibret.com',
    canonical: 'https://menberekibret.com',
  },

  /**
   * Default SEO metadata
   */
  seo: {
    title: 'Menbere Kibret — Cybersecurity Analyst Portfolio',
    description:
      'Portfolio of Menbere Kibret, a Toronto-based Cybersecurity Analyst specializing in SOC operations, SIEM monitoring, vulnerability assessment, and Active Directory/IAM administration.',
    keywords: [
      'cybersecurity analyst',
      'security operations',
      'SOC analyst',
      'SIEM',
      'incident response',
      'vulnerability assessment',
      'MITRE ATT&CK',
      'Active Directory',
      'identity and access management',
      'Toronto',
      'Menbere Kibret',
    ],
  },

  /**
   * Default OG image — generated at build time via src/app/opengraph-image.tsx
   */
  defaultImage: '/opengraph-image',

  /**
   * Supported languages
   */
  languages: {
    default: 'en-US',
    supported: ['en-US'],
  },

  /**
   * Theme configuration
   */
  theme: {
    defaultMode: 'dark',
    color: '#0b0d10',
  },

  /**
   * Educational background (for schema.org alumniOf)
   */
  education: [
    { name: 'Addis Ababa University', type: 'EducationalOrganization' },
    { name: 'Defense Engineering College', type: 'EducationalOrganization' },
    { name: 'Humber Polytechnic', type: 'EducationalOrganization' },
    { name: 'Toronto School of Management', type: 'EducationalOrganization' },
  ],

  /**
   * Areas of expertise
   */
  expertise: [
    'Cybersecurity Operations (SOC/SIEM)',
    'Threat Monitoring & Incident Response',
    'Vulnerability Assessment & Risk Analysis',
    'Active Directory Administration',
    'Identity & Access Management',
    'Windows & Linux Administration',
    'Security Automation & Scripting',
    'Cloud Technologies (Microsoft Azure)',
    'Technical Documentation & SOP Development',
  ],
} as const;

export type SiteConfig = typeof siteConfig;
