"use client";

import { useState } from "react";
import { SlideView } from "@/components/home/SlideView";
import { sampleImages } from "@/data/slides";
import { validateImageFile, validateSlideForm, type SlideFormErrors, type SlideFormValues } from "@/lib/sliderValidation";
import type { Slide, SlideInput } from "@/types/slider";
import { FormField, inputClass } from "./FormField";

function toValues(slide?: Slide): SlideFormValues {
  return {
    title: slide?.title ?? "",
    subtitle: slide?.subtitle ?? "",
    description: slide?.description ?? "",
    desktopUrl: slide?.desktopImage.url ?? "",
    desktopAlt: slide?.desktopImage.alt ?? "",
    mobileUrl: slide?.mobileImage?.url ?? "",
    mobileAlt: slide?.mobileImage?.alt ?? "",
    primaryLabel: slide?.primaryCta.label ?? "",
    primaryHref: slide?.primaryCta.href ?? "",
    secondaryLabel: slide?.secondaryCta?.label ?? "",
    secondaryHref: slide?.secondaryCta?.href ?? "",
    active: slide?.active ?? true,
    status: slide?.status ?? "draft",
  };
}

function toPreview(v: SlideFormValues, placeholders: { desktop: boolean; mobile: boolean }): Slide {
  return {
    id: "preview",
    title: v.title || "Slide heading",
    subtitle: v.subtitle,
    description: v.description,
    desktopImage: { url: v.desktopUrl || "/images/hero/hero.svg", alt: v.desktopAlt, isPlaceholder: placeholders.desktop || !v.desktopUrl },
    mobileImage: v.mobileUrl ? { url: v.mobileUrl, alt: v.mobileAlt, isPlaceholder: placeholders.mobile } : undefined,
    primaryCta: { label: v.primaryLabel || "Button", href: "#" },
    secondaryCta: v.secondaryLabel ? { label: v.secondaryLabel, href: "#" } : undefined,
    order: 0,
    active: v.active,
    status: v.status,
    createdAt: "",
    updatedAt: "",
  };
}

interface SlideFormProps {
  slide?: Slide;
  saving: boolean;
  onSave: (input: SlideInput) => void;
  onCancel: () => void;
}

export function SlideForm({ slide, saving, onSave, onCancel }: SlideFormProps) {
  const [values, setValues] = useState<SlideFormValues>(() => toValues(slide));
  const [errors, setErrors] = useState<SlideFormErrors>({});
  const [placeholders, setPlaceholders] = useState({
    desktop: slide?.desktopImage.isPlaceholder ?? false,
    mobile: slide?.mobileImage?.isPlaceholder ?? false,
  });

  const set = <K extends keyof SlideFormValues>(key: K, value: SlideFormValues[K]) => setValues((v) => ({ ...v, [key]: value }));
  const describe = (id: string, key: keyof SlideFormValues) => ({
    id,
    "aria-invalid": errors[key] ? true : undefined,
    "aria-describedby": errors[key] ? `${id}-error` : undefined,
  });

  const pickFile = (target: "desktop" | "mobile", file: File | undefined) => {
    if (!file) return;
    const problem = validateImageFile(file);
    const urlKey = target === "desktop" ? "desktopUrl" : "mobileUrl";
    if (problem) {
      setErrors((e) => ({ ...e, [urlKey]: problem }));
      return;
    }
    setErrors((e) => ({ ...e, [urlKey]: undefined }));
    set(urlKey, URL.createObjectURL(file)); // browser-only preview; the backend will store the real file
    setPlaceholders((p) => ({ ...p, [target]: false }));
  };

  const pickSample = (target: "desktop" | "mobile", url: string) => {
    if (!url) return;
    set(target === "desktop" ? "desktopUrl" : "mobileUrl", url);
    setPlaceholders((p) => ({ ...p, [target]: true }));
  };

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    const result = validateSlideForm(values, { desktopIsPlaceholder: placeholders.desktop, mobileIsPlaceholder: placeholders.mobile });
    setErrors(result.errors);
    if (result.data) onSave(result.data);
  };

  const imageControls = (target: "desktop" | "mobile") => {
    const prefix = target === "desktop" ? "desktop" : "mobile";
    const urlKey = `${prefix}Url` as const;
    const altKey = `${prefix}Alt` as const;
    return (
      <div className="space-y-3 rounded-lg border border-slate-200 p-4">
        <p className="text-sm font-semibold text-ink">{target === "desktop" ? "Desktop image" : "Mobile image (optional)"}</p>
        <FormField id={`${prefix}-file`} label="Upload image" required={false} hint="JPG, PNG or WebP, up to 5 MB." error={errors[urlKey]}>
          <input
            {...describe(`${prefix}-file`, urlKey)}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={(e) => pickFile(target, e.target.files?.[0])}
            className="block w-full text-sm file:mr-3 file:rounded-lg file:border-0 file:bg-brand-50 file:px-3 file:py-2 file:text-sm file:font-medium file:text-brand-700"
          />
        </FormField>
        <FormField id={`${prefix}-sample`} label="Or use a sample image">
          <select id={`${prefix}-sample`} className={inputClass} value="" onChange={(e) => pickSample(target, e.target.value)}>
            <option value="">Choose a sample</option>
            {sampleImages.map((s) => (
              <option key={s.url} value={s.url}>
                {s.label}
              </option>
            ))}
          </select>
        </FormField>
        <FormField id={`${prefix}-alt`} label="Image description" required={target === "desktop"} error={errors[altKey]}>
          <input {...describe(`${prefix}-alt`, altKey)} className={inputClass} value={values[altKey]} onChange={(e) => set(altKey, e.target.value)} />
        </FormField>
        {values[urlKey] ? (
          <p className="text-xs text-ink-soft">
            Image selected.{" "}
            <button type="button" className="text-brand-600 underline" onClick={() => set(urlKey, "")}>
              Remove
            </button>
          </p>
        ) : null}
      </div>
    );
  };

  return (
    <form onSubmit={submit} noValidate className="space-y-6 rounded-xl border border-slate-200 bg-white p-5 shadow-card">
      <h2 className="text-lg font-semibold text-ink">{slide ? "Edit slide" : "Add slide"}</h2>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="space-y-4">
          <FormField id="title" label="Heading" required error={errors.title}>
            <input {...describe("title", "title")} className={inputClass} value={values.title} onChange={(e) => set("title", e.target.value)} />
          </FormField>
          <FormField id="subtitle" label="Subtitle" error={errors.subtitle}>
            <input {...describe("subtitle", "subtitle")} className={inputClass} value={values.subtitle} onChange={(e) => set("subtitle", e.target.value)} />
          </FormField>
          <FormField id="description" label="Description" error={errors.description}>
            <textarea {...describe("description", "description")} rows={3} className={inputClass} value={values.description} onChange={(e) => set("description", e.target.value)} />
          </FormField>

          <div className="grid gap-4 sm:grid-cols-2">
            <FormField id="primaryLabel" label="Main button text" required error={errors.primaryLabel}>
              <input {...describe("primaryLabel", "primaryLabel")} className={inputClass} value={values.primaryLabel} onChange={(e) => set("primaryLabel", e.target.value)} />
            </FormField>
            <FormField id="primaryHref" label="Main button link" required hint="For example /donate or https://…" error={errors.primaryHref}>
              <input {...describe("primaryHref", "primaryHref")} className={inputClass} value={values.primaryHref} onChange={(e) => set("primaryHref", e.target.value)} />
            </FormField>
            <FormField id="secondaryLabel" label="Second button text" error={errors.secondaryLabel}>
              <input {...describe("secondaryLabel", "secondaryLabel")} className={inputClass} value={values.secondaryLabel} onChange={(e) => set("secondaryLabel", e.target.value)} />
            </FormField>
            <FormField id="secondaryHref" label="Second button link" error={errors.secondaryHref}>
              <input {...describe("secondaryHref", "secondaryHref")} className={inputClass} value={values.secondaryHref} onChange={(e) => set("secondaryHref", e.target.value)} />
            </FormField>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <FormField id="status" label="Publication status">
              <select id="status" className={inputClass} value={values.status} onChange={(e) => set("status", e.target.value as SlideFormValues["status"])}>
                <option value="draft">Draft</option>
                <option value="published">Published</option>
              </select>
            </FormField>
            <div className="flex items-end pb-2">
              <label className="flex items-center gap-2 text-sm text-ink">
                <input type="checkbox" checked={values.active} onChange={(e) => set("active", e.target.checked)} className="h-4 w-4" />
                Show on the homepage when published
              </label>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          {imageControls("desktop")}
          {imageControls("mobile")}
        </div>
      </div>

      <div>
        <p className="mb-2 text-sm font-semibold text-ink">Preview</p>
        <div className="h-[26rem] overflow-hidden rounded-xl border border-slate-200">
          <SlideView slide={toPreview(values, placeholders)} />
        </div>
      </div>

      <div className="flex justify-end gap-3">
        <button type="button" onClick={onCancel} className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-ink hover:bg-slate-50">
          Cancel
        </button>
        <button type="submit" disabled={saving} className="rounded-lg bg-brand-700 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-800 disabled:opacity-60">
          {saving ? "Saving…" : "Save slide"}
        </button>
      </div>
    </form>
  );
}
