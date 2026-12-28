import Badge from './Badge.jsx';

export default function SectionHeader({
  badge,
  title,
  subtitle,
  align = 'left',
  action = null,
  className = '',
}) {
  const isCentered = align === 'center';

  return (
    <div
      className={`flex flex-col gap-4 ${
        isCentered
          ? 'items-center text-center'
          : 'md:flex-row md:items-end md:justify-between'
      } ${className}`}
    >
      <div className={isCentered ? 'max-w-2xl' : 'max-w-2xl'}>
        {badge ? (
          <div className="mb-3">
            <Badge variant="accent">{badge}</Badge>
          </div>
        ) : null}
        <h2
          className="font-serif text-2xl font-medium tracking-tight text-[#2C1E16] text-balance sm:text-3xl lg:text-4xl dark:text-stone-100"
        >
          {title}
        </h2>
        {subtitle ? (
          <p className="mt-2.5 text-sm leading-relaxed text-stone-600 sm:mt-3 sm:text-base dark:text-stone-400">
            {subtitle}
          </p>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}
