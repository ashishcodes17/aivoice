import { Suspense } from "react";
import { notFound } from "next/navigation";
import { AgentForm } from "@/components/dashboard/agent-form";
import { PageFallback } from "@/components/dashboard/page-header";
import { DeleteAgent } from "@/components/dashboard/delete-agent";
import { deleteAgent } from "@/app/dashboard/actions";
import { requireOrg } from "@/lib/dashboard";
import { formatDid } from "@/lib/phone";
import { isTestDid, TEST_DID_DISPLAY, TEST_NUMBER_ID } from "@/lib/test-number";
import type { Agent } from "@/lib/types";

export const metadata = { title: "Edit agent" };

export default function EditAgentPage({ params }: PageProps<"/dashboard/agents/[id]">) {
  return (
    <div className="mx-auto w-full max-w-[96rem] px-4 py-6 sm:px-6 sm:py-8">
      <Suspense fallback={<PageFallback />}>
        <Editor params={params} />
      </Suspense>
    </div>
  );
}

async function Editor({ params }: { params: PageProps<"/dashboard/agents/[id]">["params"] }) {
  const { id } = await params;
  const { supabase, org } = await requireOrg();
  const { data } = await supabase.from("agents").select("*").eq("id", id).eq("org_id", org.id).maybeSingle();
  if (!data) notFound();
  const agent = data as Agent;
  const [{ data: nums }, { data: bal }] = await Promise.all([
    supabase.from("phone_numbers").select("id, did_number, agent_id").eq("org_id", org.id).not("agent_id", "is", null),
    supabase.from("wallet_balances").select("balance_paise").eq("org_id", org.id).maybeSingle(),
  ]);
  const linked = (nums ?? []).filter((n) => n.agent_id === agent.id).length;
  const canTest = Number(bal?.balance_paise ?? 0) >= Number(process.env.CALL_RATE_PAISE_PER_MIN ?? 300);
  const own = (nums ?? []).filter((n) => !isTestDid(n.did_number as string)).map((n) => ({ value: n.id as string, label: formatDid(n.did_number as string) }));
  // Everyone can test from the shared line, so there is always something to pick.
  const testNumbers = [{ value: TEST_NUMBER_ID, label: `Test number · ${TEST_DID_DISPLAY}` }, ...own];

  return (
    <AgentForm agent={agent} testNumbers={testNumbers} linkedNumbers={linked} canTest={canTest} dangerZone={<DeleteAgent name={agent.name} action={deleteAgent.bind(null, agent.id)} />} />
  );
}
