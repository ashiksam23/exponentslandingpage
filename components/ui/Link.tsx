import React from 'react';
import type { Page } from '../../types';
import { PAGE_TO_PATH, navigate, prefetch, scrollToSection } from '../../lib/router';

export interface LinkProps extends Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> {
  to: Page;
  /** Section id on the target page (no '#'). */
  hash?: string;
  className?: string;
  children?: React.ReactNode;
}

/**
 * Internal link. Real <a href>, so open-in-new-tab, copy link and crawlers work.
 * Plain left clicks are handled client-side. Set aria-current yourself where needed.
 */
export const Link: React.FC<LinkProps> = ({ to, hash, className, children, onClick, onMouseEnter, onFocus, ...rest }) => {
  const href = PAGE_TO_PATH[to] + (hash ? '#' + hash : '');

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (e.defaultPrevented) return;
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (rest.target && rest.target !== '_self') return;
    e.preventDefault();
    if (to === 'home' && hash) {
      scrollToSection(hash);
    } else {
      navigate(to, { hash });
    }
  };

  return (
    <a
      {...rest}
      href={href}
      className={className}
      onClick={handleClick}
      onMouseEnter={(e) => {
        prefetch(to);
        onMouseEnter?.(e);
      }}
      onFocus={(e) => {
        prefetch(to);
        onFocus?.(e);
      }}
    >
      {children}
    </a>
  );
};
