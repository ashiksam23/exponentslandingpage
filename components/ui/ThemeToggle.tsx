import React from 'react';
import { Moon, Sun } from 'lucide-react';
import { triggerHaptic } from '../../utils/haptics';

export interface ThemeToggleProps {
  isDark: boolean;
  toggle?: () => void;
  /** @deprecated use toggle */
  toggleTheme?: () => void;
  className?: string;
}

export const ThemeToggle: React.FC<ThemeToggleProps> = ({ isDark, toggle, toggleTheme, className = '' }) => {
  const label = isDark ? 'Switch to light theme' : 'Switch to dark theme';
  return (
    <button
      type="button"
      onClick={() => {
        triggerHaptic('light');
        (toggle ?? toggleTheme)?.();
      }}
      aria-label={label}
      title={label}
      className={`inline-flex h-9 w-9 items-center justify-center rounded text-muted transition-colors duration-fast ease-premium hover:bg-surface-2 hover:text-fg ${className}`}
    >
      {isDark ? <Sun aria-hidden="true" className="h-[18px] w-[18px]" /> : <Moon aria-hidden="true" className="h-[18px] w-[18px]" />}
    </button>
  );
};
