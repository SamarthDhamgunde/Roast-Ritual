export default function Badge({ children, variant = 'neutral', className = '' }) {
  const variants = {
    neutral:
      'bg-stone-100 text-stone-700 border-stone-200/80 dark:bg-stone-800 dark:text-stone-300 dark:border-stone-700',
    accent:
      'bg-amber-50 text-amber-900 border-amber-200/80 dark:bg-amber-950/60 dark:text-amber-200 dark:border-amber-800/70',
    quiet:
      'bg-transparent text-stone-600 border-stone-300/80 dark:text-stone-300 dark:border-stone-700',
  };

  return (
    <span
      className={`inline-flex items-center whitespace-nowrap shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-medium tracking-wide ${
        variants[variant] || variants.neutral
      } ${className}`}
    >
      {children}
    </span>
  );
}
