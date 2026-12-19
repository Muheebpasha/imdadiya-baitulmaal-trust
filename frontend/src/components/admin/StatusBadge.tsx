export type BadgeTone = "published" | "draft" | "inactive" | "demo" | "soon";

const tones: Record<BadgeTone, string> = {
  published: "bg-leaf-50 text-leaf-700 ring-leaf-100",
  draft: "bg-amber-50 text-amber-800 ring-amber-200",
  inactive: "bg-slate-100 text-slate-600 ring-slate-200",
  demo: "bg-amber-50 text-amber-800 ring-amber-200",
  soon: "bg-slate-100 text-slate-500 ring-slate-200",
};

export function StatusBadge({ tone, children }: { tone: BadgeTone; children: React.ReactNode }) {
  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset ${tones[tone]}`}>
      {children}
    </span>
  );
}
