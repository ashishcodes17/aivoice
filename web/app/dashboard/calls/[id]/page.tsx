import { Suspense } from "react";
import { notFound } from "next/navigation";
import { CostBreakdown } from "@/components/dashboard/cost-breakdown";
import { OutcomeCard } from "@/components/dashboard/outcome-card";
import { Page, PageFallback } from "@/components/dashboard/page-header";
import { Panel } from "@/components/dashboard/panel";
import { Badge } from "@/components/ui/badge";
import { requireOrg } from "@/lib/dashboard";
import { callStatus, duration, formatDateTime, rupees } from "@/lib/format";
import { formatDid } from "@/lib/phone";
import { cn } from "@/lib/utils";
import type { Call } from "@/lib/types";

export const metadata = { title: "Call" };

export default function CallPage({ params }: PageProps<"/dashboard/calls/[id]">) {
  return (
    <Page>
      <Suspense fallback={<PageFallback />}>
        <Detail params={params} />
      </Suspense>
    </Page>
  );
}

async function Detail({ params }: { params: PageProps<"/dashboard/calls/[id]">["params"] }) {
  const { id } = await params;
  const { supabase, org } = await requireOrg();
  const [callRes, linesRes] = await Promise.all([
    supabase
      .from("calls")
      .select("id, direction, status, from_number, to_number, duration_seconds, cost_paise, created_at, metadata, agents(name)")
      .eq("id", id)
      .eq("org_id", org.id)
      .maybeSingle(),
    supabase.from("call_transcripts").select("id, role, content").eq("call_id", id).order("id"),
  ]);
  if (!callRes.data) notFound();
  const call = callRes.data as unknown as Call;
  const lines = linesRes.data ?? [];

  const status = callStatus(call);
  const facts = [
    ["From", call.from_number ? formatDid(call.from_number) : "—"],
    ["To", call.to_number ? formatDid(call.to_number) : "—"],
    ["Agent", call.agents?.name ?? "—"],
    ["Duration", duration(call.duration_seconds)],
    // The cost card repeats the charge, so it is only listed here when that card is missing.
    ...(call.metadata?.cost ? [] : [["Cost", rupees(call.cost_paise)]]),
  ];

  const other = call.direction === "inbound" ? call.from_number : call.to_number;

  return (
    <>
      <div>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
          <h1 className="font-heading font-semibold text-2xl tabular-nums tracking-[-0.03em]">{other ? formatDid(other.length === 10 ? `91${other}` : other) : "Unknown number"}</h1>
          <Badge variant={status.variant}>{status.label}</Badge>
        </div>
        <p className="mt-1.5 text-muted-foreground text-sm">
          {call.direction === "inbound" ? "Incoming" : "Outgoing"} call · {formatDateTime(call.created_at)}
        </p>
      </div>

      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <div className="min-w-0 space-y-6">
          {call.metadata?.outcome && <OutcomeCard outcome={call.metadata.outcome} />}

          <Panel title="Transcript">
            {lines.length ? (
              <div className="space-y-4">
                {lines.map((l) => {
                  const caller = l.role === "user";
                  return (
                    <div key={l.id} className={cn("flex", caller && "justify-end")}>
                      <div className="max-w-[88%] sm:max-w-[75%]">
                        <p className={cn("mb-1 text-muted-foreground text-xs", caller && "text-right")}>{caller ? "Caller" : "Agent"}</p>
                        <p className={cn("break-words rounded-2xl px-4 py-2.5 text-[15px] leading-6", caller ? "rounded-tr-md bg-primary text-primary-foreground" : "rounded-tl-md bg-muted")}>{l.content}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <p className="rounded-xl bg-muted/40 px-4 py-10 text-center text-muted-foreground text-sm">No transcript was recorded for this call.</p>
            )}
          </Panel>
        </div>

        <aside className="space-y-4 lg:sticky lg:top-20">
          <Panel title="Details" className="sm:p-5">
            <dl className="-my-2.5 divide-y">
              {facts.map(([k, v]) => (
                <div key={k} className="flex items-baseline justify-between gap-4 py-2.5 text-sm">
                  <dt className="shrink-0 text-muted-foreground">{k}</dt>
                  <dd className="min-w-0 break-words text-right font-medium tabular-nums">{v}</dd>
                </div>
              ))}
            </dl>
          </Panel>
          {call.metadata?.cost && <CostBreakdown cost={call.metadata.cost} chargedPaise={call.cost_paise} />}
        </aside>
      </div>
    </>
  );
}
