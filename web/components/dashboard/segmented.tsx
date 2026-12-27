"use client";

import { SearchIcon } from "lucide-react";
import { cn } from "@/lib/utils";

/** Pill filter. Scrolls sideways on a phone instead of wrapping. */
export function Segmented<T extends string>({
  items,
  value,
  onChange,
  label,
  className,
}: {
  items: readonly { value: T; label: string }[];
  value: T;
  onChange: (v: T) => void;
  label: string;
  className?: string;
}) {
  return (
    <div role="group" aria-label={label} className={cn("no-scrollbar flex w-fit max-w-full gap-1 overflow-x-auto rounded-full bg-muted p-1", className)}>
      {items.map((i) => (
        <button
          key={i.value}
          type="button"
          aria-pressed={value === i.value}
          onClick={() => onChange(i.value)}
          className={cn(
            "shrink-0 cursor-pointer whitespace-nowrap rounded-full px-3.5 py-1.5 text-sm outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset",
            value === i.value ? "bg-background font-medium shadow-sm" : "text-muted-foreground hover:text-foreground",
          )}
        >
          {i.label}
        </button>
      ))}
    </div>
  );
}

export function SearchInput({ className, ...props }: React.ComponentProps<"input">) {
  return (
    <div className={cn("relative", className)}>
      <SearchIcon className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
      <input
        className="h-10 w-full rounded-full border bg-background pr-3 pl-9 text-base outline-none transition-shadow placeholder:text-muted-foreground focus:border-primary/40 focus:ring-4 focus:ring-primary/15 sm:text-sm"
        {...props}
      />
    </div>
  );
}
