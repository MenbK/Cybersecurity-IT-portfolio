/**
 * SocialIcons Component
 * Social media icon links (desktop only)
 */

'use client';

import { Github, Linkedin, Mail } from 'lucide-react';
import { socialConfig } from '@/config/social.config';

export function SocialIcons() {
  return (
    <div className="hidden lg:flex items-center gap-2">
      <a
        href={socialConfig.linkedin.url}
        target="_blank"
        rel="noopener noreferrer"
        className="w-9 h-9 rounded-md bg-surface-1 border border-line flex items-center justify-center text-ink-muted hover:text-ink hover:border-line-strong transition-all duration-300"
        aria-label={socialConfig.linkedin.label}
      >
        <Linkedin size={18} />
      </a>
      <a
        href={socialConfig.github.url}
        target="_blank"
        rel="noopener noreferrer"
        className="w-9 h-9 rounded-md bg-surface-1 border border-line flex items-center justify-center text-ink-muted hover:text-ink hover:border-line-strong transition-all duration-300"
        aria-label={socialConfig.github.label}
      >
        <Github size={18} />
      </a>
      <a
        href={socialConfig.email.url}
        className="w-9 h-9 rounded-md bg-surface-1 border border-line flex items-center justify-center text-ink-muted hover:text-ink hover:border-line-strong transition-all duration-300"
        aria-label={socialConfig.email.label}
      >
        <Mail size={18} />
      </a>
    </div>
  );
}
