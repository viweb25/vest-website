'use client';

import React from 'react';

function cx(...parts: Array<string | undefined | false | null>): string {
  return parts.filter(Boolean).join(' ');
}

export interface FlowSectionProps {
  className?: string;
  paddingClassName?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
  'aria-label'?: string;
}

export const FlowSection: React.FC<FlowSectionProps> = ({
  className,
  paddingClassName = 'py-16 md:py-24',
  style = {},
  children,
  'aria-label': ariaLabel,
}) => (
  <section
    aria-label={ariaLabel}
    className={cx('relative w-full overflow-x-clip', className)}
    style={style}
  >
    <div
      className={cx(
        'flow-art-container relative flex w-full flex-col justify-start gap-8 px-[4vw]',
        paddingClassName,
        className
      )}
      style={style}
    >
      {children}
    </div>
  </section>
);

export interface FlowArtProps {
  children: React.ReactNode;
  className?: string;
  'aria-label'?: string;
}

export const FlowArt: React.FC<FlowArtProps> = ({
  children,
  className,
  'aria-label': ariaLabel = 'Technology overview sections',
}) => (
  <div aria-label={ariaLabel} className={cx('w-full overflow-x-clip', className)}>
    {children}
  </div>
);
