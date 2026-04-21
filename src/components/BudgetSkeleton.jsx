export function BudgetSkeleton() {
  return (
    <div className="animate-pulse space-y-10" aria-busy="true" aria-live="polite">
      <span className="sr-only">Loading your budget…</span>

      <div className="h-36 rounded-2xl bg-slate-200/70" />

      <div className="grid gap-10 lg:grid-cols-5 lg:items-start">
        <div className="space-y-4 lg:col-span-2">
          <div className="h-4 w-40 rounded bg-slate-200/80" />
          <div className="h-3 w-full max-w-sm rounded bg-slate-200/60" />
          <div className="mt-6 h-10 w-full rounded-lg bg-slate-200/70" />
          <div className="h-10 w-full rounded-lg bg-slate-200/60" />
          <div className="h-10 w-full rounded-lg bg-slate-200/60" />
          <div className="h-10 w-full rounded-lg bg-slate-200/50" />
        </div>
        <div className="lg:col-span-3">
          <div className="h-4 w-28 rounded bg-slate-200/80" />
          <div className="mt-3 h-3 w-64 rounded bg-slate-200/60" />
          <div className="mt-10 h-40 rounded-xl bg-slate-200/60" />
        </div>
      </div>
    </div>
  );
}
