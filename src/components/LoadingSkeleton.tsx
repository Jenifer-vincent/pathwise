const LoadingSkeleton = () => {
  return (
    <div className="max-w-6xl mx-auto px-4 py-16">
      {/* Section title skeleton */}
      <div className="h-7 w-64 rounded-lg animate-shimmer mb-8" />
      
      {/* Filter chips skeleton */}
      <div className="flex gap-2 mb-8">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="h-8 w-24 rounded-full animate-shimmer" />
        ))}
      </div>

      {/* Course cards skeleton */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-16">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <div key={i} className="glass-card p-5 space-y-3" style={{ animationDelay: `${i * 0.05}s` }}>
            <div className="flex justify-between">
              <div className="space-y-2 flex-1">
                <div className="h-4 w-3/4 rounded animate-shimmer" />
                <div className="flex gap-2">
                  <div className="h-5 w-16 rounded-full animate-shimmer" />
                  <div className="h-5 w-20 rounded-full animate-shimmer" />
                </div>
              </div>
              <div className="h-8 w-12 rounded-lg animate-shimmer" />
            </div>
            <div className="h-3 w-full rounded animate-shimmer" />
            <div className="h-3 w-2/3 rounded animate-shimmer" />
            <div className="h-3 w-20 rounded animate-shimmer mt-2" />
          </div>
        ))}
      </div>

      {/* Roadmap skeleton */}
      <div className="h-7 w-56 rounded-lg animate-shimmer mb-8" />
      <div className="space-y-6">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="flex gap-6">
            <div className="w-10 h-10 rounded-full animate-shimmer shrink-0" />
            <div className="glass-card p-5 flex-1 space-y-2">
              <div className="h-4 w-1/2 rounded animate-shimmer" />
              <div className="h-3 w-full rounded animate-shimmer" />
              <div className="h-3 w-3/4 rounded animate-shimmer" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LoadingSkeleton;
