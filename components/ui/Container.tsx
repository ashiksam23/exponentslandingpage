import React from 'react';

export type ContainerWidth = 'narrow' | 'default' | 'wide';

export const WIDTH_CLASSES: Record<ContainerWidth, string> = {
  narrow: 'max-w-narrow',
  default: 'max-w-content',
  wide: 'max-w-wide',
};

export interface ContainerProps {
  width?: ContainerWidth;
  className?: string;
  children?: React.ReactNode;
  as?: React.ElementType;
}

export const Container: React.FC<ContainerProps> = ({ width = 'default', className = '', children, as: Tag = 'div' }) => (
  <Tag className={`mx-auto w-full px-6 ${WIDTH_CLASSES[width]} ${className}`}>{children}</Tag>
);
