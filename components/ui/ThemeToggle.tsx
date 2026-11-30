import React from 'react';
import { Moon, Sun } from 'lucide-react';
import { triggerHaptic } from '../../utils/haptics';

export interface ThemeToggleProps {
  /** @deprecated ignored. The icon follows the `.dark` class via CSS, so server and client markup match. */
  isDark?: boolean;
  toggle?: () => void;
  /** @deprecated use toggle */
  toggleTheme?: () => void;
  className?: string;
}

/**
 * Theme switch. Hydration-safe: both icons are always rendered and swapped with `dark:` classes, and
 * the label does not depend on the current theme (the theme is only known in the browser).
 */
export const ThemeToggle: React.FC<ThemeToggleProps> = ({ toggle, toggleTheme, className = '' }) => (
  <button
    type="button"
    onClick={() => {
      triggerHaptic('light');
      (toggle ?? toggleTheme)?.();
    }}
    aria-label="Toggle light and dark theme"
    title="Toggle theme"
    className={`inline-flex h-9 w-9 items-center justify-center rounded text-muted transition-colors duration-fast ease-premium hover:bg-surface-2 hover:text-fg ${className}`}
  >
    <Sun aria-hidden="true" className="hidden h-[18px] w-[18px] dark:block" />
    <Moon aria-hidden="true" className="block h-[18px] w-[18px] dark:hidden" />
  </button>
);
