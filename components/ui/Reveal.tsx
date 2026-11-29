import React from 'react';
import { motion } from 'framer-motion';

/** Stagger helper: <Reveal delay={revealDelay(i)}>. */
export const revealDelay = (i: number): number => i * 0.06;

export interface RevealProps {
  delay?: number;
  as?: 'div' | 'li' | 'section' | 'article' | 'span' | 'header';
  className?: string;
  children?: React.ReactNode;
}

/** Subtle rise-in on first scroll into view. Respects reduced motion via <MotionConfig reducedMotion="user">. */
export const Reveal: React.FC<RevealProps> = ({ delay = 0, as = 'div', className, children }) => {
  const Tag = motion[as] as typeof motion.div;
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1], delay }}
    >
      {children}
    </Tag>
  );
};
