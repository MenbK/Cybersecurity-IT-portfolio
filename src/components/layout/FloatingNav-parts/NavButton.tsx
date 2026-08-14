/**
 * NavButton Component
 * Reusable navigation button with tooltip and active state
 */

'use client';

import { m } from 'framer-motion';
import { type NavItem } from '@/config/constants/navigation';

interface NavButtonProps {
  item: NavItem;
  isActive: boolean;
  index: number;
  staggerDelay: number;
  onClick: () => void;
}

export function NavButton({ item, isActive, index, staggerDelay, onClick }: NavButtonProps) {
  const Icon = item.icon;

  return (
    <m.button
      onClick={onClick}
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * staggerDelay }}
      className={`
        relative group p-3 rounded-md transition-all duration-300
        ${isActive
          ? 'bg-signal text-surface-0'
          : 'text-ink-muted hover:text-ink hover:bg-surface-2'
        }
      `}
      aria-label={item.label}
      aria-current={isActive ? 'page' : undefined}
    >
      <Icon size={20} />

      {/* Tooltip - Shows on hover regardless of active state */}
      <span
        className={`
          absolute right-full mr-4 top-1/2 -translate-y-1/2
          px-3 py-2 rounded-md text-sm whitespace-nowrap
          opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none
          ${isActive
            ? 'bg-surface-1 border border-signal/50 text-signal'
            : 'bg-surface-1 border border-line text-ink-muted'
          }
        `}
      >
        {item.label}
      </span>
    </m.button>
  );
}
