import type { Metadata } from "next";
import Link from "next/link";
import { FormField, inputClass } from "@/components/admin/FormField";
import { StatusBadge } from "@/components/admin/StatusBadge";

export const metadata: Metadata = { title: "Sign in" };

/** Placeholder only. No credentials are collected or checked. */
export default function AdminLoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-10">
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-card">
        <h1 className="text-2xl font-semibold text-ink">Administrator sign-in</h1>
        <div className="mt-2">
          <StatusBadge tone="soon">Not available yet</StatusBadge>
        </div>
        <p className="mt-4 text-sm text-ink-soft">
          Sign-in will be enabled when the backend (Spring Security with JWT) is connected. Until then this form does nothing
          and no password is accepted.
        </p>
        <form className="mt-6 space-y-4" aria-disabled="true">
          <FormField id="email" label="Email address">
            <input id="email" type="email" disabled className={inputClass} />
          </FormField>
          <FormField id="password" label="Password">
            <input id="password" type="password" disabled className={inputClass} />
          </FormField>
          <button type="button" disabled className="w-full cursor-not-allowed rounded-lg bg-slate-300 px-4 py-2.5 text-sm font-semibold text-white">
            Sign in
          </button>
        </form>
        <Link href="/admin" className="mt-6 inline-block text-sm text-brand-600 hover:underline">
          Continue to the dashboard preview
        </Link>
      </div>
    </main>
  );
}
