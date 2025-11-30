export function ArticleCardSkeleton() {
  return (
    <div className="rounded-xl overflow-hidden bg-surface-800/50 border border-surface-700/50 animate-pulse">
      <div className="p-5">
        {/* Category badge skeleton */}
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="h-6 w-20 bg-surface-700 rounded-lg" />
          <div className="h-5 w-5 bg-surface-700 rounded" />
        </div>

        {/* Title skeleton */}
        <div className="space-y-2 mb-3">
          <div className="h-5 bg-surface-700 rounded w-full" />
          <div className="h-5 bg-surface-700 rounded w-3/4" />
        </div>

        {/* Organization skeleton */}
        <div className="flex items-center gap-1.5 mb-2">
          <div className="h-4 w-4 bg-surface-700 rounded" />
          <div className="h-4 bg-surface-700 rounded w-32" />
        </div>

        {/* Location skeleton */}
        <div className="flex items-center gap-1.5 mb-3">
          <div className="h-4 w-4 bg-surface-700 rounded" />
          <div className="h-4 bg-surface-700 rounded w-24" />
        </div>

        {/* Summary skeleton */}
        <div className="space-y-2 mb-4">
          <div className="h-4 bg-surface-700 rounded w-full" />
          <div className="h-4 bg-surface-700 rounded w-5/6" />
        </div>

        {/* Footer skeleton */}
        <div className="flex items-center justify-between pt-3 border-t border-surface-700/50">
          <div className="h-5 bg-surface-700 rounded w-24" />
          <div className="h-4 w-4 bg-surface-700 rounded" />
        </div>
      </div>
    </div>
  );
}

export function ArticleListSkeleton({ count = 6 }: { count?: number }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {Array.from({ length: count }).map((_, i) => (
        <ArticleCardSkeleton key={i} />
      ))}
    </div>
  );
}

