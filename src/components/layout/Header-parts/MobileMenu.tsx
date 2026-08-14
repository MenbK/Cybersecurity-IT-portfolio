/**
 * MobileMenu Component
 * Mobile navigation drawer with links and social icons
 */

'use client';

import { m, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { Github, Linkedin, Mail } from 'lucide-react';
import { socialConfig } from '@/config/social.config';

interface NavLink {
  href: string;
  label: string;
  isAnchor: boolean;
}

interface MobileMenuProps {
  isOpen: boolean;
  links: NavLink[];
  onClose: () => void;
}

export function MobileMenu({ isOpen, links, onClose }: MobileMenuProps) {
  const handleAnchorClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    onClose();

    const sectionId = href.replace('#', '');
    const element = document.getElementById(sectionId);

    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <m.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          className="lg:hidden bg-surface-0 border-t border-line overflow-hidden"
        >
          <div className="container mx-auto px-6 py-4 flex flex-col gap-2">
            {links.map((link) =>
              link.isAnchor ? (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleAnchorClick(e, link.href)}
                  className="px-4 py-3 text-ink-muted hover:text-ink hover:bg-surface-1 rounded-md transition-colors cursor-pointer"
                >
                  {link.label}
                </a>
              ) : (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={onClose}
                  className="px-4 py-3 text-ink-muted hover:text-ink hover:bg-surface-1 rounded-md transition-colors"
                >
                  {link.label}
                </Link>
              )
            )}

            {/* Social Links - Mobile */}
            <div className="flex items-center gap-6 px-4 py-3 mt-2 border-t border-line">
              <a
                href={socialConfig.linkedin.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-ink-muted hover:text-ink transition-colors"
                aria-label={socialConfig.linkedin.label}
              >
                <Linkedin size={18} />
                <span>LinkedIn</span>
              </a>
              <a
                href={socialConfig.github.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-ink-muted hover:text-ink transition-colors"
                aria-label={socialConfig.github.label}
              >
                <Github size={18} />
                <span>GitHub</span>
              </a>
              <a
                href={socialConfig.email.url}
                className="flex items-center gap-2 text-ink-muted hover:text-ink transition-colors"
                aria-label={socialConfig.email.label}
              >
                <Mail size={18} />
                <span>Email</span>
              </a>
            </div>
          </div>
        </m.div>
      )}
    </AnimatePresence>
  );
}
