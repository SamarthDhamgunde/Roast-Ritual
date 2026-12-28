import { Link } from 'react-router-dom';

const VARIANT_CLASSES = {
  primary:
    'bg-amber-700 text-white hover:bg-amber-800 dark:bg-amber-600 dark:text-white dark:hover:bg-amber-500 border border-transparent',
  secondary:
    'bg-[#2C1E16] text-[#FAF8F5] hover:bg-stone-800 dark:bg-stone-100 dark:text-stone-950 dark:hover:bg-white border border-transparent',
  outline:
    'bg-transparent text-[#2C1E16] border border-stone-300 hover:border-stone-900 hover:bg-stone-100/70 dark:text-stone-100 dark:border-stone-700 dark:hover:border-stone-400 dark:hover:bg-stone-900',
};

const SIZE_CLASSES = {
  sm: 'min-h-[38px] px-3 py-2 text-xs',
  md: 'min-h-[42px] px-5 py-2.5 text-sm',
  lg: 'min-h-[46px] px-6 py-3 text-sm sm:text-base',
};

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  to,
  type = 'button',
  className = '',
  disabled = false,
  onClick,
  ...rest
}) {
  const classes = `inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 rounded-lg font-medium transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] motion-safe:active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF8F5] dark:focus-visible:ring-offset-stone-950 disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer ${
    VARIANT_CLASSES[variant] || VARIANT_CLASSES.primary
  } ${SIZE_CLASSES[size] || SIZE_CLASSES.md} ${className}`;

  if (to) {
    return (
      <Link to={to} className={classes} onClick={onClick} {...rest}>
        {children}
      </Link>
    );
  }

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={classes}
      {...rest}
    >
      {children}
    </button>
  );
}
