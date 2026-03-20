export const LoadingGrid = ({ cards = 4 }) => (
  <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
    {Array.from({ length: cards }).map((_, index) => (
      <div key={`loading-card-${index + 1}`} className="skeleton-block overflow-hidden">
        <div className="aspect-[16/10] bg-slate-800/70 sm:aspect-[4/5]" />
        <div className="space-y-2.5 p-3 sm:p-4">
          <div className="h-4 w-2/3 rounded-full bg-slate-800/70" />
          <div className="h-3 w-1/2 rounded-full bg-slate-800/70" />
          <div className="h-3 w-1/3 rounded-full bg-slate-800/70" />
        </div>
      </div>
    ))}
  </div>
);
