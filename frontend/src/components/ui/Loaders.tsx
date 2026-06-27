export function ProductSkeleton() {
  return (
    <div className="card overflow-hidden animate-pulse">
      <div className="aspect-[4/3] bg-slate-200 dark:bg-dark-700" />
      <div className="p-4 space-y-3">
        <div className="h-4 bg-slate-200 dark:bg-dark-700 rounded w-3/4" />
        <div className="h-4 bg-slate-200 dark:bg-dark-700 rounded w-1/2" />
        <div className="h-3 bg-slate-200 dark:bg-dark-700 rounded w-2/3" />
        <div className="h-10 bg-slate-200 dark:bg-dark-700 rounded-xl" />
      </div>
    </div>
  );
}

export function PageLoader() {
  return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <div className="relative">
        <div className="w-16 h-16 border-4 border-slate-200 dark:border-dark-700 rounded-full" />
        <div className="absolute inset-0 w-16 h-16 border-4 border-orange-500 rounded-full border-t-transparent animate-spin" />
      </div>
    </div>
  );
}

export function InlineLoader({ size = 20 }: { size?: number }) {
  return (
    <div
      className="inline-block border-2 border-current border-t-transparent rounded-full animate-spin"
      style={{ width: size, height: size }}
    />
  );
}
