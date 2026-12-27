export const rupees = (paise: number) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR" }).format(paise / 100).replace("-", "−");

// Provider costs are fractions of a rupee, so show more precision than a wallet balance.
export const inr = (value: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 2,
    maximumFractionDigits: value !== 0 && Math.abs(value) < 1 ? 4 : 2,
  }).format(value);

export function duration(seconds: number) {
  if (!seconds) return "0s";
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return m ? `${m}m ${String(s).padStart(2, "0")}s` : `${s}s`;
}

/** What a call's status means to a person. A finished call with no talk time was never picked up. */
export function callStatus(c: { status: string; direction: string; duration_seconds: number }) {
  if (c.status === "failed") return { key: "failed", label: "Failed", variant: "error" } as const;
  if (c.status === "initiated") return { key: "active", label: "Calling", variant: "outline" } as const;
  if (c.status === "answered") return { key: "active", label: "In progress", variant: "info" } as const;
  if (!c.duration_seconds) return { key: "missed", label: c.direction === "inbound" ? "Missed" : "Not answered", variant: "warning" } as const;
  return { key: "completed", label: "Completed", variant: "success" } as const;
}

const dateTime = new Intl.DateTimeFormat("en-IN", {
  day: "numeric",
  month: "short",
  hour: "numeric",
  minute: "2-digit",
  timeZone: "Asia/Kolkata",
});
export const formatDateTime = (iso: string) => dateTime.format(new Date(iso));
