import { cn } from "@/lib/utils";

export function Skeleton({ className }: { className?: string }) {
  return <div aria-hidden="true" className={cn("skeleton rounded-2xl", className)} />;
}

export function GallerySkeleton({ count = 6 }: { count?: number }) {
  return (
    <div role="status" aria-label="Loading gallery" className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: count }, (_, i) => (
        <Skeleton key={i} className="aspect-[4/3]" />
      ))}
      <span className="sr-only">Loading…</span>
    </div>
  );
}

export function TeamSkeleton({ count = 4 }: { count?: number }) {
  return (
    <div role="status" aria-label="Loading team" className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {Array.from({ length: count }, (_, i) => (
        <Skeleton key={i} className="h-96" />
      ))}
      <span className="sr-only">Loading…</span>
    </div>
  );
}
