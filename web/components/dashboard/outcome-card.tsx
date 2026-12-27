import { Panel } from "@/components/dashboard/panel";
import { Badge } from "@/components/ui/badge";
import type { CallOutcome } from "@/lib/types";

export const outcomeLabel: Record<CallOutcome["outcome"], { label: string; variant: "success" | "info" | "warning" | "secondary" | "outline" }> = {
  visit_requested: { label: "Agreed to next step", variant: "success" },
  callback_requested: { label: "Wants a call back", variant: "info" },
  busy_call_later: { label: "Call later", variant: "warning" },
  info_only: { label: "Questions only", variant: "secondary" },
  not_interested: { label: "Not interested", variant: "outline" },
  no_conversation: { label: "No conversation", variant: "outline" },
  qualified_lead: { label: "Qualified lead", variant: "success" },
  quote_requested: { label: "Wants a quotation", variant: "success" },
  wrong_number: { label: "Wrong number", variant: "outline" },
  do_not_call: { label: "Do not call", variant: "warning" },
};

export function OutcomeBadge({ outcome }: { outcome?: CallOutcome | null }) {
  if (!outcome) return <span className="text-muted-foreground">—</span>;
  const o = outcomeLabel[outcome.outcome] ?? outcomeLabel.info_only;
  return <Badge variant={o.variant}>{o.label}</Badge>;
}

export function OutcomeCard({ outcome }: { outcome: CallOutcome }) {
  const o = outcomeLabel[outcome.outcome] ?? outcomeLabel.info_only;
  const rows = [
    ["Name", outcome.name],
    ["Needs", outcome.need],
    ["Preferred time", outcome.preferred_time],
    ["Other number", outcome.phone],
    ...Object.entries(outcome.details ?? {}).map(([k, v]) => [k.charAt(0).toUpperCase() + k.slice(1), v]),
  ].filter(([, v]) => v) as [string, string][];
  return (
    <Panel
      title="What came of it"
      description="Written automatically from the transcript. Check it before acting on it."
      action={
        <span className="flex flex-wrap gap-2">
          <Badge variant={o.variant}>{o.label}</Badge>
          {outcome.follow_up && <Badge variant="warning">Needs a follow-up</Badge>}
        </span>
      }
    >
      <p className="rounded-xl bg-muted/40 px-4 py-3 text-[15px] leading-7">{outcome.summary}</p>
      {rows.length > 0 && (
        <dl className="mt-3 divide-y">
          {rows.map(([k, v]) => (
            <div key={k} className="grid gap-x-4 gap-y-0.5 py-3 text-sm last:pb-0 sm:grid-cols-[10rem_1fr]">
              <dt className="text-muted-foreground">{k}</dt>
              <dd className="break-words font-medium first-letter:uppercase">{v}</dd>
            </div>
          ))}
        </dl>
      )}
    </Panel>
  );
}
