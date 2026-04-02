import React from 'react';
import { cn, tokens } from '../styles/tokens';

export default function Input({
  label = 'Input',
  placeholder = 'Enter text',
  value = '',
  onChange,
  error = '',
  disabled = false,
  id = 'design-system-input',
}) {
  const hasError = Boolean(error);

  return (
    <div className="w-full max-w-md">
      <label htmlFor={id} className="mb-1 block text-sm font-medium text-slate-700 dark:text-slate-200">
        {label}
      </label>
      <input
        id={id}
        aria-label={label}
        aria-invalid={hasError}
        aria-describedby={hasError ? `${id}-error` : undefined}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        disabled={disabled}
        className={cn(
          'w-full border bg-white text-slate-900 placeholder:text-slate-400',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2',
          'disabled:cursor-not-allowed disabled:opacity-60 dark:bg-slate-900 dark:text-slate-100',
          tokens.spacing.md,
          tokens.radius.md,
          tokens.colors.ring,
          hasError ? 'border-red-500' : 'border-slate-300 dark:border-slate-700'
        )}
      />
      {hasError && (
        <p id={`${id}-error`} className={cn('mt-1 text-sm', tokens.colors.danger)} role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
