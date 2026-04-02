import React from 'react';
import { cn, tokens } from '../styles/tokens';

export default function Container({ children, className = '' }) {
  return <div className={cn(tokens.spacing.container, 'w-full', className)}>{children}</div>;
}
