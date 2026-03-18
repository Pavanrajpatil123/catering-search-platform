export function LoadingSkeleton() {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
      {Array.from({ length: 6 }).map((_, index) => (
        <div key={index} className="surface-card animate-pulse p-5">
          <div className="h-6 w-2/3 rounded bg-slate-200" />
          <div className="mt-3 h-4 w-1/3 rounded bg-slate-200" />
          <div className="mt-5 h-8 w-1/2 rounded bg-slate-200" />
          <div className="mt-4 flex gap-2">
            <div className="h-6 w-16 rounded-full bg-slate-200" />
            <div className="h-6 w-20 rounded-full bg-slate-200" />
          </div>
          <div className="mt-6 h-9 w-28 rounded-lg bg-slate-200" />
        </div>
      ))}
    </div>
  );
}

export function EmptyState() {
  return (
    <div className="surface-card px-6 py-10 text-center">
      <p className="text-lg font-semibold text-slate-800">No caterers found</p>
      <p className="mt-1 text-sm text-slate-500">Try changing search text or expanding the price range.</p>
    </div>
  );
}

export function ErrorState({ message }) {
  return (
    <div className="surface-card border-red-200 bg-red-50 px-6 py-10 text-center">
      <p className="text-lg font-semibold text-red-700">Something went wrong</p>
      <p className="mt-1 text-sm text-red-600">{message}</p>
    </div>
  );
}
