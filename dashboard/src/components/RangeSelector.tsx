"use client";

import { useRouter, usePathname, useSearchParams } from "next/navigation";
import { useTransition } from "react";

const OPTIONS: { value: 7 | 28 | 90; label: string }[] = [
  { value: 7, label: "7d" },
  { value: 28, label: "28d" },
  { value: 90, label: "90d" },
];

export default function RangeSelector({ active }: { active: 7 | 28 | 90 }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [, startTransition] = useTransition();

  const onSelect = (value: number) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("range", String(value));
    startTransition(() => {
      router.replace(`${pathname}?${params.toString()}`, { scroll: false });
    });
  };

  return (
    <div
      role="tablist"
      aria-label="Time range"
      className="inline-flex items-center rounded-lg border border-default bg-card p-1 tabular text-sm"
    >
      {OPTIONS.map((opt) => {
        const isActive = opt.value === active;
        return (
          <button
            key={opt.value}
            role="tab"
            aria-selected={isActive}
            onClick={() => onSelect(opt.value)}
            className={
              "px-3 py-1.5 rounded-md transition-colors " +
              (isActive
                ? "bg-card-elevated text-foreground"
                : "text-muted hover:text-foreground")
            }
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
