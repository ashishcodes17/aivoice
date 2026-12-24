"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/button";

export default function DashboardError({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);
  return (
    <div className="flex min-h-[70svh] flex-col items-center justify-center px-6 text-center">
      <h1 className="font-heading font-semibold text-3xl tracking-[-0.035em]">Something went wrong</h1>
      <p className="mt-2 max-w-sm text-muted-foreground text-sm leading-6">We could not finish that. Your data is safe. Try again in a moment.</p>
      <Button className="mt-6" onClick={() => retry()}>
        Try again
      </Button>
    </div>
  );
}
