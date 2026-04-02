import React from 'react';
import { cn, tokens } from '../styles/tokens';

const sizeMap = {
  sm: `text-sm ${tokens.spacing.sm}`,
  md: `text-base ${tokens.spacing.md}`,
  lg: `text-lg ${tokens.spacing.lg}`,
};

const variantMap = {
  primary: tokens.colors.primary,
  secondary: tokens.colors.secondary,
};

export default function Button({
  label,
  variant = 'primary',
  size = 'md',
  disabled = false,
  loading = false,
  onClick,
}) {
  const isDisabled = disabled || loading;

  return (
    <button
      type="button"
      aria-label={label}
      disabled={isDisabled}
      onClick={onClick}
      className={cn(
        'inline-flex items-center justify-center gap-2 font-semibold transition-all duration-200',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2',
        tokens.colors.ring,
        sizeMap[size],
        variantMap[variant],
        tokens.radius.md,
        'hover:-translate-y-0.5',
        isDisabled && 'cursor-not-allowed opacity-50 hover:translate-y-0'
      )}
    >
      {loading && (
        <span
          aria-hidden="true"
          className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent"
        />
      )}
      <span>{loading ? 'Loading...' : label}</span>
    </button>
  );
}
