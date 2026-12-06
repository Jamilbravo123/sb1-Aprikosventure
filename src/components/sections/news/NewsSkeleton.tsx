export default function NewsSkeleton() {
  return (
    <div aria-hidden="true">
      {Array.from({ length: 3 }).map((_, i) => (
        <div key={i} className="grid gap-x-10 gap-y-4 border-t border-hairline py-8 first:border-t-0 first:pt-0 lg:grid-cols-12">
          <div className="space-y-2 lg:col-span-3">
            <div className="skeleton-shimmer max-lg:mx-auto h-3.5 w-24 rounded" />
            <div className="skeleton-shimmer max-lg:mx-auto h-3.5 w-20 rounded" />
          </div>
          <div className="space-y-3 lg:col-span-9">
            <div className="skeleton-shimmer max-lg:mx-auto h-6 w-3/4 rounded" />
            <div className="skeleton-shimmer max-lg:mx-auto h-4 w-full rounded" />
            <div className="skeleton-shimmer max-lg:mx-auto h-4 w-5/6 rounded" />
          </div>
        </div>
      ))}
    </div>
  );
}
