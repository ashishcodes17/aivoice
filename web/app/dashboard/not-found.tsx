import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex min-h-[70svh] flex-1 flex-col items-center justify-center px-6 text-center">
      <h1 className="font-heading font-semibold text-3xl tracking-[-0.035em]">Page not found</h1>
      <p className="mt-2 max-w-sm text-muted-foreground text-sm leading-6">This item may have been deleted, or the link is wrong.</p>
      <Button className="mt-6" render={<Link href="/dashboard" />}>
        Back to overview
      </Button>
    </div>
  );
}
