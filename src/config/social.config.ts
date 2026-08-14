/**
 * Social Media Configuration
 *
 * Sourced from Resume.pdf and information confirmed directly by Menbere — see
 * PROJECT_CONTEXT.md. No Twitter/X profile is listed anywhere, so it is omitted rather than
 * filled with a placeholder.
 */

export const socialConfig = {
  linkedin: {
    username: 'menberekibret',
    url: 'https://linkedin.com/in/menberekibret',
    label: 'LinkedIn',
  },

  github: {
    username: 'MenbereKibret',
    url: 'https://github.com/MenbereKibret',
    label: 'GitHub',
  },

  email: {
    address: 'menbereakibret@gmail.com',
    url: 'mailto:menbereakibret@gmail.com',
    label: 'Email',
  },
} as const;

export type SocialConfig = typeof socialConfig;
