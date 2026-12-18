"use client";

import type { Category } from "@/content/site";

export type CategoryOption = Category | "All";

type CategoryFilterProps = {
  options: CategoryOption[];
  active: CategoryOption;
  onChange: (option: CategoryOption) => void;
  label: string;
};

export function CategoryFilter({ options, active, onChange, label }: CategoryFilterProps) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-2">
      {options.map((option) => (
        <button
          key={option}
          type="button"
          aria-pressed={active === option}
          onClick={() => onChange(option)}
          className="min-h-11 rounded-full border-2 border-navy-900 px-5 font-semibold text-navy-900 transition-colors hover:bg-navy-900/10 aria-pressed:bg-navy-900 aria-pressed:text-cream"
        >
          {option}
        </button>
      ))}
    </div>
  );
}
