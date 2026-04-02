import React from 'react';
import { cn, tokens } from '../styles/tokens';

export default function Card({ children, className = '' }) {
  return (
    <section
      className={cn(
        'border border-slate-200 dark:border-slate-700',
        tokens.colors.surface,
        tokens.radius.lg,
        tokens.shadows.md,
        tokens.spacing.card,
        className
      )}
    >
      {children}
    </section>
  );
}
