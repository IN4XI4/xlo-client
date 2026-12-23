import { METRIC_CLASS, ROW_GRID_CLASS } from './CreatedStoryRow';

export function CreatedStoryRowSkeleton() {
  return (
    <div className={`${ROW_GRID_CLASS} animate-pulse border-b border-gray-200 py-3 last:border-b-0`}>
      <div className="aspect-square rounded-xl bg-gray-200" />
      <div className="min-w-0">
        <div className="h-4 w-3/5 rounded-full bg-gray-200" />
        <div className="mt-2 flex gap-2">
          <div className="h-3.5 w-28 rounded-full bg-gray-200" />
          <div className="h-3.5 w-8 rounded-full bg-gray-200" />
        </div>
        <div className="mt-2 h-3 w-40 rounded-full bg-gray-200 md:hidden" />
      </div>
      {Array.from({ length: 4 }).map((_, i) => (
        <div key={i} className={METRIC_CLASS}>
          <div className="ml-auto h-4 w-9 rounded-full bg-gray-200" />
        </div>
      ))}
    </div>
  );
}
