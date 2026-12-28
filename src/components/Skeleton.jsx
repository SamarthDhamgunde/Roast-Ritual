export function Skeleton({ className = '' }) {
  return (
    <div
      aria-hidden="true"
      className={`relative overflow-hidden rounded-md bg-stone-200/80 dark:bg-stone-800 ${className}`}
    >
      <div className="motion-safe:animate-shimmer absolute inset-0 bg-gradient-to-r from-transparent via-white/55 to-transparent dark:via-stone-700/50" />
    </div>
  );
}

export function ProductCardSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="flex h-full flex-col overflow-hidden rounded-xl border border-stone-200 bg-white dark:border-stone-800 dark:bg-stone-900"
    >
      <Skeleton className="aspect-[4/3] w-full rounded-none" />
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1 space-y-2.5">
            <Skeleton className="h-5 w-20 rounded-full" />
            <Skeleton className="h-6 w-3/4" />
          </div>
          <Skeleton className="mt-1 h-5 w-12 shrink-0" />
        </div>
        <div className="mt-3 space-y-2">
          <Skeleton className="h-3.5 w-full" />
          <Skeleton className="h-3.5 w-5/6" />
        </div>
        <div className="mt-5 flex gap-2 border-t border-stone-100 pt-4 dark:border-stone-800">
          <Skeleton className="h-[38px] flex-1 rounded-lg" />
          <Skeleton className="h-[38px] flex-1 rounded-lg" />
        </div>
      </div>
    </div>
  );
}

export function ProductDetailSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="mt-6 grid grid-cols-1 gap-8 sm:mt-8 lg:grid-cols-2 lg:gap-14"
    >
      <div>
        <Skeleton className="aspect-[4/3] w-full rounded-xl" />
        <div className="mt-4 flex justify-between">
          <Skeleton className="h-3.5 w-48" />
          <Skeleton className="h-3.5 w-24" />
        </div>
      </div>

      <div className="rounded-xl border border-stone-200 bg-white p-5 sm:p-7 lg:p-8 dark:border-stone-800 dark:bg-stone-900">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-3">
            <Skeleton className="h-5 w-24 rounded-full" />
            <Skeleton className="h-9 w-52" />
          </div>
          <div className="space-y-2">
            <Skeleton className="h-3 w-16" />
            <Skeleton className="h-7 w-20" />
          </div>
        </div>
        <div className="mt-5 space-y-2">
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-11/12" />
          <Skeleton className="h-4 w-2/3" />
        </div>
        <div className="mt-8 border-t border-stone-200 pt-6 dark:border-stone-800">
          <Skeleton className="h-4 w-12" />
          <div className="mt-3 grid grid-cols-1 gap-2.5 min-[360px]:grid-cols-3 sm:gap-3">
            <Skeleton className="h-16 rounded-lg" />
            <Skeleton className="h-16 rounded-lg" />
            <Skeleton className="h-16 rounded-lg" />
          </div>
        </div>
        <div className="mt-7 border-t border-stone-200 pt-6 dark:border-stone-800">
          <Skeleton className="h-4 w-28" />
          <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            <Skeleton className="h-16 rounded-lg" />
            <Skeleton className="h-16 rounded-lg" />
            <Skeleton className="h-16 rounded-lg" />
            <Skeleton className="h-16 rounded-lg" />
          </div>
        </div>
        <div className="mt-8 border-t border-stone-200 pt-6 dark:border-stone-800">
          <div className="flex gap-3">
            <Skeleton className="h-12 flex-1 rounded-lg" />
            <Skeleton className="h-12 w-28 rounded-lg" />
          </div>
        </div>
      </div>
    </div>
  );
}

export function LocationCardSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="flex h-full flex-col overflow-hidden rounded-xl border border-stone-200 bg-white dark:border-stone-800 dark:bg-stone-900"
    >
      <Skeleton className="aspect-[4/3] w-full rounded-none" />
      <div className="flex flex-1 flex-col p-6">
        <Skeleton className="h-7 w-28" />
        <Skeleton className="mt-2 h-4 w-48" />
        <div className="mt-4 space-y-2">
          <Skeleton className="h-3.5 w-full" />
          <Skeleton className="h-3.5 w-5/6" />
        </div>
        <div className="mt-5 space-y-3">
          <Skeleton className="h-4 w-11/12" />
          <Skeleton className="h-4 w-3/4" />
          <Skeleton className="h-4 w-1/2" />
        </div>
        <div className="mt-5 flex flex-wrap gap-1.5">
          <Skeleton className="h-5 w-24 rounded-full" />
          <Skeleton className="h-5 w-28 rounded-full" />
          <Skeleton className="h-5 w-20 rounded-full" />
        </div>
        <div className="mt-auto pt-5">
          <Skeleton className="h-11 w-full rounded-lg" />
        </div>
      </div>
    </div>
  );
}
