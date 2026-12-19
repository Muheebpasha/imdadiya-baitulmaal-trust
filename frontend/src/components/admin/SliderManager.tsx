"use client";

import { useEffect, useState } from "react";
import { ArrowDown, ArrowUp, Pencil, Plus, Trash2 } from "lucide-react";
import { createSlide, deleteSlide, isDemoSliderStore, listSlides, reorderSlides, updateSlide } from "@/services/sliderService";
import type { Slide, SlideInput } from "@/types/slider";
import { ConfirmDialog } from "./ConfirmDialog";
import { DataTable } from "./DataTable";
import { EmptyState } from "./EmptyState";
import { SlideForm } from "./SlideForm";
import { StatusBadge } from "./StatusBadge";

type Editing = { mode: "new" } | { mode: "edit"; slide: Slide } | null;

export function SliderManager() {
  const [slides, setSlides] = useState<Slide[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [editing, setEditing] = useState<Editing>(null);
  const [saving, setSaving] = useState(false);
  const [toDelete, setToDelete] = useState<Slide | null>(null);

  useEffect(() => {
    let cancelled = false;
    listSlides()
      .then((data) => !cancelled && setSlides(data))
      .catch(() => !cancelled && setError("Slides could not be loaded. Try again later."))
      .finally(() => !cancelled && setLoading(false));
    return () => {
      cancelled = true;
    };
  }, []);

  const run = async (action: () => Promise<unknown>, success: string) => {
    setError(null);
    setNotice(null);
    try {
      await action();
      setSlides(await listSlides());
      setNotice(success);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong. Try again.");
    }
  };

  const save = async (input: SlideInput) => {
    if (!editing) return;
    setSaving(true);
    await run(
      () => (editing.mode === "new" ? createSlide(input) : updateSlide(editing.slide.id, input)),
      editing.mode === "new" ? "Slide added." : "Slide saved.",
    );
    setSaving(false);
    setEditing(null);
  };

  const move = (index: number, delta: -1 | 1) => {
    const ids = slides.map((s) => s.id);
    const target = index + delta;
    if (target < 0 || target >= ids.length) return;
    [ids[index], ids[target]] = [ids[target], ids[index]];
    void run(() => reorderSlides(ids), "Order updated.");
  };

  const toggleActive = (slide: Slide) => {
    const input: SlideInput = {
      title: slide.title,
      subtitle: slide.subtitle,
      description: slide.description,
      desktopImage: slide.desktopImage,
      mobileImage: slide.mobileImage,
      primaryCta: slide.primaryCta,
      secondaryCta: slide.secondaryCta,
      active: !slide.active,
      status: slide.status,
    };
    void run(() => updateSlide(slide.id, input), slide.active ? "Slide hidden." : "Slide shown.");
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="text-2xl font-semibold text-ink">Homepage slider</h1>
          {isDemoSliderStore() ? <StatusBadge tone="demo">Demo, not saved to a server</StatusBadge> : null}
        </div>
        {!editing ? (
          <button type="button" onClick={() => setEditing({ mode: "new" })} className="inline-flex items-center gap-2 rounded-lg bg-brand-700 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-800">
            <Plus aria-hidden="true" className="h-4 w-4" /> Add slide
          </button>
        ) : null}
      </div>

      {isDemoSliderStore() ? (
        <p className="text-sm text-ink-soft">
          Changes here live in this browser tab only. They are lost on refresh and do not change the public homepage until the
          backend is connected. Only slides that are published and active appear on the homepage.
        </p>
      ) : null}

      <div role="status" aria-live="polite">
        {notice ? <p className="text-sm font-medium text-leaf-700">{notice}</p> : null}
      </div>
      {error ? (
        <p role="alert" className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
          {error}
        </p>
      ) : null}

      {editing ? (
        <SlideForm
          key={editing.mode === "edit" ? editing.slide.id : "new"}
          slide={editing.mode === "edit" ? editing.slide : undefined}
          saving={saving}
          onSave={save}
          onCancel={() => setEditing(null)}
        />
      ) : loading ? (
        <p className="text-sm text-ink-soft">Loading slides…</p>
      ) : (
        <DataTable
          caption="Homepage slides in display order"
          rows={slides}
          getRowId={(s) => s.id}
          empty={
            <EmptyState
              title="No slides yet"
              description="Add a slide to show it in the homepage carousel. Until then the homepage shows its standard hero."
            />
          }
          columns={[
            { key: "order", header: "Order", render: (s) => slides.findIndex((x) => x.id === s.id) + 1 },
            { key: "title", header: "Heading", render: (s) => <span className="font-medium text-ink">{s.title}</span> },
            {
              key: "status",
              header: "Status",
              render: (s) => (
                <div className="flex flex-wrap gap-1.5">
                  <StatusBadge tone={s.status === "published" ? "published" : "draft"}>{s.status === "published" ? "Published" : "Draft"}</StatusBadge>
                  {!s.active ? <StatusBadge tone="inactive">Hidden</StatusBadge> : null}
                </div>
              ),
            },
            { key: "updated", header: "Updated", render: (s) => new Date(s.updatedAt).toLocaleDateString("en-IN") },
            {
              key: "actions",
              header: "Actions",
              render: (s) => {
                const i = slides.findIndex((x) => x.id === s.id);
                const btn = "rounded-lg p-2 text-ink hover:bg-slate-100 disabled:opacity-30 disabled:hover:bg-transparent";
                return (
                  <div className="flex items-center gap-0.5">
                    <button type="button" className={btn} aria-label={`Move ${s.title} up`} disabled={i === 0} onClick={() => move(i, -1)}>
                      <ArrowUp aria-hidden="true" className="h-4 w-4" />
                    </button>
                    <button type="button" className={btn} aria-label={`Move ${s.title} down`} disabled={i === slides.length - 1} onClick={() => move(i, 1)}>
                      <ArrowDown aria-hidden="true" className="h-4 w-4" />
                    </button>
                    <button type="button" className="rounded-lg px-2 py-1.5 text-sm text-brand-700 hover:bg-slate-100" onClick={() => toggleActive(s)}>
                      {s.active ? "Hide" : "Show"}
                    </button>
                    <button type="button" className={btn} aria-label={`Edit ${s.title}`} onClick={() => setEditing({ mode: "edit", slide: s })}>
                      <Pencil aria-hidden="true" className="h-4 w-4" />
                    </button>
                    <button type="button" className={`${btn} text-red-700`} aria-label={`Delete ${s.title}`} onClick={() => setToDelete(s)}>
                      <Trash2 aria-hidden="true" className="h-4 w-4" />
                    </button>
                  </div>
                );
              },
            },
          ]}
        />
      )}

      <ConfirmDialog
        open={toDelete !== null}
        title="Delete this slide?"
        description={toDelete ? `“${toDelete.title}” will be removed from the slider. This cannot be undone.` : ""}
        confirmLabel="Delete slide"
        onCancel={() => setToDelete(null)}
        onConfirm={() => {
          const target = toDelete;
          setToDelete(null);
          if (target) void run(() => deleteSlide(target.id), "Slide deleted.");
        }}
      />
    </div>
  );
}
