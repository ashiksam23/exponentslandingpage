import React, { useEffect, useRef } from 'react';

/** Stagger helper: <Reveal delay={revealDelay(i)}>. */
export const revealDelay = (i: number): number => i * 0.06;

export interface RevealProps {
  delay?: number;
  as?: 'div' | 'li' | 'section' | 'article' | 'span' | 'header';
  className?: string;
  id?: string;
  children?: React.ReactNode;
}

/**
 * Subtle rise-in on first scroll into view (styles: [data-reveal] in index.css; off under reduced motion).
 *
 * The prerendered HTML is fully visible: nothing on screen waits for JavaScript. Once the page is running, only
 * blocks still below the viewport are hidden, then shown as they scroll in. The attribute is set on the DOM node
 * (React always renders it empty), so there is no re-render and nothing to mismatch on hydration.
 */
export const Reveal: React.FC<RevealProps> = ({ delay = 0, as = 'div', className, id, children }) => {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        const hidden = el.dataset.reveal === 'hidden';
        if (!hidden && entry.boundingClientRect.top >= window.innerHeight) {
          el.dataset.reveal = 'hidden';
        } else if (!hidden || entry.isIntersecting) {
          if (hidden) el.dataset.reveal = 'shown';
          observer.disconnect();
        }
      },
      { rootMargin: '0px 0px -10% 0px' }
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      if (el.dataset.reveal === 'hidden') el.dataset.reveal = '';
    };
  }, []);

  const Tag = as as 'div';
  return (
    <Tag
      ref={ref as React.RefObject<HTMLDivElement>}
      id={id}
      data-reveal=""
      className={className}
      style={delay ? ({ '--reveal-delay': `${delay}s` } as React.CSSProperties) : undefined}
    >
      {children}
    </Tag>
  );
};
