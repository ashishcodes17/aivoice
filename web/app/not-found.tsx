import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex min-h-[70svh] flex-1 flex-col items-center justify-center px-6 text-center">
      <h1 className="font-heading font-semibold text-3xl tracking-[-0.035em]">Page not found</h1>
      <p className="mt-2 max-w-sm text-muted-foreground text-sm leading-6">The link may be old, or the address mistyped.</p>
      <Button className="mt-6" render={<Link href="/" />}>
        Go to the home page
      </Button>
    </div>
  );
}
