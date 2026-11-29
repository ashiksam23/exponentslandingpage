import React from 'react';
import { triggerHaptic } from '../../utils/haptics';

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost';
export type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  /** Renders an <a> instead of a <button>. */
  href?: string;
  /** With href: opens in a new tab (target _blank, rel noopener noreferrer). */
  external?: boolean;
  iconRight?: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
}

const BASE =
  'inline-flex items-center justify-center gap-2 rounded font-medium transition-colors duration-fast ease-premium disabled:opacity-50 select-none';

const VARIANTS: Record<ButtonVariant, string> = {
  primary: 'bg-accent-solid text-white hover:bg-accent-solid-hover',
  secondary: 'bg-fg text-bg hover:bg-fg/90',
  outline: 'border border-line-strong text-fg hover:border-fg/40 hover:bg-surface-2',
  ghost: 'text-muted hover:text-fg hover:bg-surface-2',
};

const SIZES: Record<ButtonSize, string> = {
  sm: 'h-9 px-3.5 text-sm',
  md: 'h-11 px-5 text-[15px]',
  lg: 'h-12 px-6 text-base',
};

/** Class string for anything that should look like a Button (e.g. a <Link>). */
export function buttonClasses({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  className = '',
}: {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  className?: string;
} = {}): string {
  return [BASE, VARIANTS[variant], SIZES[size], fullWidth ? 'w-full' : '', className].filter(Boolean).join(' ');
}

/**
 * Button. Never navigates on its own: pass `href` (renders <a>) or `onClick`.
 * For booking CTAs use <CtaLink> instead.
 */
export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  href,
  external = false,
  iconRight,
  children,
  className = '',
  onClick,
  type,
  ...props
}) => {
  const classes = buttonClasses({ variant, size, fullWidth, className });
  const content = (
    <>
      {children}
      {iconRight}
    </>
  );

  if (href) {
    const { disabled: _disabled, form: _form, formAction: _fa, name: _name, value: _value, ...anchorProps } = props;
    return (
      <a
        {...(anchorProps as unknown as React.AnchorHTMLAttributes<HTMLAnchorElement>)}
        href={href}
        className={classes}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        onClick={(e) => {
          triggerHaptic('light');
          onClick?.(e as unknown as React.MouseEvent<HTMLButtonElement>);
        }}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      {...props}
      type={type ?? 'button'}
      className={classes}
      onClick={(e) => {
        triggerHaptic('light');
        onClick?.(e);
      }}
    >
      {content}
    </button>
  );
};
