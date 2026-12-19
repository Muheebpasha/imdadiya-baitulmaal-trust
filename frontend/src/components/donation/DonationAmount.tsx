"use client";

import { useId } from "react";
import { siteConfig } from "@/config/site";
import { formatINR } from "@/lib/utils";
import { cn } from "@/lib/utils";

export type AmountChoice = number | "custom";

interface DonationAmountProps {
  choice: AmountChoice | null;
  customValue: string;
  error?: string;
  onChoiceChange: (choice: AmountChoice) => void;
  onCustomChange: (value: string) => void;
}

export function DonationAmount({ choice, customValue, error, onChoiceChange, onCustomChange }: DonationAmountProps) {
  const customId = useId();
  const errorId = `${customId}-error`;
  const { presetAmounts, minAmount, maxAmount } = siteConfig.payment;

  const options: AmountChoice[] = [...presetAmounts, "custom"];

  return (
    <fieldset aria-describedby={error ? errorId : undefined}>
      <legend className="text-sm font-semibold text-brand-800">
        Donation Amount{" "}
        <span aria-hidden="true" className="text-red-600">
          *
        </span>
      </legend>
      <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-5">
        {options.map((option) => {
          const selected = choice === option;
          const label = option === "custom" ? "Custom Amount" : formatINR(option);
          return (
            <label
              key={String(option)}
              className={cn(
                "flex min-h-14 cursor-pointer items-center justify-center rounded-2xl border-2 px-3 py-3 text-center text-base font-bold transition-all duration-200",
                "has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-brand-300",
                selected
                  ? "border-leaf-500 bg-leaf-50 text-leaf-700 shadow-card"
                  : "border-brand-100 bg-white text-brand-800 hover:border-brand-300",
                option === "custom" && "col-span-2 sm:col-span-1",
              )}
            >
              <input
                type="radio"
                name="amount-choice"
                className="sr-only"
                checked={selected}
                onChange={() => onChoiceChange(option)}
              />
              {label}
            </label>
          );
        })}
      </div>

      {choice === "custom" && (
        <div className="mt-4">
          <label htmlFor={customId} className="text-sm font-semibold text-brand-800">
            Enter amount (₹)
          </label>
          <div className="relative mt-1.5">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 font-semibold text-ink-soft"
            >
              ₹
            </span>
            <input
              id={customId}
              type="number"
              inputMode="numeric"
              min={minAmount}
              max={maxAmount}
              step={1}
              value={customValue}
              onChange={(e) => onCustomChange(e.target.value)}
              aria-invalid={error ? true : undefined}
              aria-describedby={error ? errorId : undefined}
              placeholder="e.g. 750"
              className={cn(
                "w-full rounded-xl border bg-white py-3 pl-9 pr-4 text-base shadow-sm focus:border-brand-500 focus:outline-none focus:ring-4 focus:ring-brand-100",
                error ? "border-red-500" : "border-brand-200",
              )}
            />
          </div>
        </div>
      )}
      <p id={errorId} role={error ? "alert" : undefined} className="mt-2 min-h-5 text-sm text-red-700">
        {error}
      </p>
    </fieldset>
  );
}
