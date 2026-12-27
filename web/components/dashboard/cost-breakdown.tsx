import { Panel } from "@/components/dashboard/panel";
import { inr, rupees } from "@/lib/format";
import type { CostSummary } from "@/lib/types";

export function CostBreakdown({ cost, chargedPaise }: { cost: CostSummary; chargedPaise: number }) {
  const rows = [
    { part: "AI model", detail: `${cost.llm.prompt_tokens.toLocaleString("en-IN")} tokens in, ${cost.llm.completion_tokens.toLocaleString("en-IN")} out`, inr: cost.llm.inr },
    { part: "Voice", detail: `${cost.tts.characters} characters`, inr: cost.tts.inr },
    { part: "Hearing", detail: `${Math.round(cost.stt.seconds)} s of audio`, inr: cost.stt.inr },
  ].filter((r) => r.inr != null);
  return (
    <Panel title="Cost" className="sm:p-5">
      <dl className="-my-2.5 divide-y text-sm">
        {rows.map((r) => (
          <div key={r.part} className="flex items-baseline justify-between gap-4 py-2.5">
            <dt className="min-w-0">
              {r.part}
              <span className="block text-muted-foreground text-xs">{r.detail}</span>
            </dt>
            <dd className="tabular-nums">{inr(r.inr ?? 0)}</dd>
          </div>
        ))}
        <div className="flex items-baseline justify-between gap-4 py-2.5 text-muted-foreground">
          <dt>AI cost{cost.complete ? "" : " (partial)"}</dt>
          <dd className="tabular-nums">{inr(cost.total_inr)}</dd>
        </div>
        <div className="flex items-baseline justify-between gap-4 py-2.5 font-medium">
          <dt>Charged to wallet</dt>
          <dd className="tabular-nums">{rupees(chargedPaise)}</dd>
        </div>
      </dl>
      <p className="mt-5 text-muted-foreground text-xs">You pay the wallet charge only. It covers the AI, voice and phone line, per started minute.</p>
    </Panel>
  );
}
