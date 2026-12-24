"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { AlertCircleIcon, MailCheckIcon } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { createClient } from "@/lib/supabase/browser";

const Title = ({ title, body }: { title: string; body: string }) => (
  <>
    <h1 className="font-heading font-semibold text-3xl tracking-[-0.035em]">{title}</h1>
    <p className="mt-2 text-muted-foreground text-sm leading-6">{body}</p>
  </>
);

const Problem = ({ children }: { children: React.ReactNode }) => (
  <Alert variant="error">
    <AlertCircleIcon />
    <AlertDescription>{children}</AlertDescription>
  </Alert>
);

export function ForgotPassword() {
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    const email = String(new FormData(e.currentTarget).get("email")).trim();
    const { error } = await createClient().auth.resetPasswordForEmail(email, { redirectTo: `${location.origin}/reset-password` });
    setBusy(false);
    if (error) return setError(error.message.toLowerCase().includes("rate limit") ? "Too many attempts. Please wait a moment and try again." : "Could not send the email. Please try again.");
    setSent(true);
  }

  return (
    <div>
      <Title title="Reset your password" body="Enter your email and we will send you a link to choose a new one." />
      <form onSubmit={onSubmit} className="mt-8 space-y-5">
        {error && <Problem>{error}</Problem>}
        {sent && (
          <Alert variant="success">
            <MailCheckIcon />
            <AlertDescription>If that email has an account, a reset link is on its way. Open it in this browser.</AlertDescription>
          </Alert>
        )}
        <Field>
          <FieldLabel>Email</FieldLabel>
          <Input name="email" type="email" size="lg" required autoComplete="email" autoFocus placeholder="you@company.com" />
        </Field>
        <Button type="submit" size="lg" className="w-full" loading={busy}>
          {sent ? "Send again" : "Send reset link"}
        </Button>
      </form>
      <p className="mt-8 text-center text-muted-foreground text-sm">
        <Link href="/login" className="font-medium text-foreground underline-offset-4 hover:underline">
          Back to sign in
        </Link>
      </p>
    </div>
  );
}

export function ResetPassword() {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Creating the client signs the person in with the code in the email link.
  useEffect(() => {
    createClient();
  }, []);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    const password = String(new FormData(e.currentTarget).get("password"));
    const { error } = await createClient().auth.updateUser({ password });
    if (error) {
      setBusy(false);
      return setError(error.name === "AuthSessionMissingError" ? "This link has expired or was already used. Request a new one." : error.message);
    }
    router.push("/dashboard");
    router.refresh();
  }

  return (
    <div>
      <Title title="Choose a new password" body="You will be signed in as soon as it is saved." />
      <form onSubmit={onSubmit} className="mt-8 space-y-5">
        {error && <Problem>{error}</Problem>}
        <Field>
          <FieldLabel>New password</FieldLabel>
          <Input name="password" type="password" size="lg" required minLength={8} autoComplete="new-password" autoFocus placeholder="At least 8 characters" />
        </Field>
        <Button type="submit" size="lg" className="w-full" loading={busy}>
          Save password
        </Button>
      </form>
      <p className="mt-8 text-center text-muted-foreground text-sm">
        <Link href="/forgot-password" className="font-medium text-foreground underline-offset-4 hover:underline">
          Request a new link
        </Link>
      </p>
    </div>
  );
}
