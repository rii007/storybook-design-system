export const tokens = {
  colors: {
    primary: 'bg-sky-600 text-white hover:bg-sky-500 active:bg-sky-700',
    secondary: 'bg-slate-100 text-slate-900 border border-slate-300 hover:bg-slate-200 active:bg-slate-300',
    background: {
      light: 'bg-white text-slate-900',
      dark: 'bg-slate-900 text-slate-100',
    },
    surface: 'bg-white dark:bg-slate-800',
    muted: 'text-slate-500 dark:text-slate-400',
    danger: 'text-red-600',
    ring: 'focus-visible:ring-sky-500',
  },
  spacing: {
    xs: 'px-2 py-1',
    sm: 'px-3 py-1.5',
    md: 'px-4 py-2',
    lg: 'px-5 py-3',
    card: 'p-4 sm:p-5',
    container: 'mx-auto px-4 sm:px-6 lg:px-8',
  },
  radius: {
    sm: 'rounded-md',
    md: 'rounded-lg',
    lg: 'rounded-xl',
    full: 'rounded-full',
  },
  shadows: {
    sm: 'shadow-sm',
    md: 'shadow-md',
    lg: 'shadow-lg',
  },
};

export const cn = (...classes) => classes.filter(Boolean).join(' ');
