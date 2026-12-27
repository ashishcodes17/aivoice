"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowUpRightIcon, BellRingIcon, HeadphonesIcon, LandmarkIcon, TargetIcon, type LucideIcon } from "lucide-react";
import { Segmented } from "@/components/dashboard/segmented";
import { AGENT_TEMPLATES, TEMPLATE_CATEGORIES, type TemplateCategory } from "@/lib/agent-templates";
import { LANGUAGES } from "@/lib/languages";

const ICONS: Record<TemplateCategory, LucideIcon> = {
  Reminder: BellRingIcon,
  Collections: LandmarkIcon,
  "Lead qualification": TargetIcon,
  Support: HeadphonesIcon,
};

const CATEGORIES = (["All", ...TEMPLATE_CATEGORIES] as const).map((c) => ({ value: c, label: c }));

export function AgentTemplates() {
  const [cat, setCat] = useState<"All" | TemplateCategory>("All");
  const list = AGENT_TEMPLATES.filter((t) => cat === "All" || t.category === cat);

  return (
    <section>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-heading font-semibold text-lg tracking-tight">Agent templates</h2>
          <p className="text-muted-foreground text-sm">Start from a ready-made agent, then edit anything before you save.</p>
        </div>
        <Segmented label="Template category" items={CATEGORIES} value={cat} onChange={setCat} />
      </div>

      <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((t) => {
          const Icon = ICONS[t.category];
          const lang = LANGUAGES.find((l) => l.value === t.language)?.label ?? t.language;
          return (
            <Link
              key={t.id}
              href={`/dashboard/agents/new?template=${t.id}`}
              className="group flex flex-col rounded-2xl border bg-card p-5 outline-none transition-colors hover:border-primary/30 hover:bg-primary/[0.03] focus-visible:ring-2 focus-visible:ring-ring"
            >
              <div className="flex items-start justify-between">
                <span className="flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Icon className="size-5" />
                </span>
                <ArrowUpRightIcon className="size-4 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
              </div>
              <h3 className="mt-4 font-heading font-semibold text-base tracking-tight">{t.name}</h3>
              <p className="mt-1.5 flex-1 text-muted-foreground text-sm leading-6">{t.summary}</p>
              <div className="mt-4 flex flex-wrap gap-1.5 text-xs">
                <span className="rounded-full border px-2.5 py-1 text-muted-foreground">{t.category}</span>
                <span className="rounded-full border px-2.5 py-1 text-muted-foreground">{lang}</span>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
