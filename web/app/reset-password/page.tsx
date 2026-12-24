import type { Metadata } from "next";
import { AuthShell } from "@/components/auth/auth-shell";
import { ResetPassword } from "@/components/auth/password-forms";

export const metadata: Metadata = { title: "Choose a new password" };

export default function Page() {
  return (
    <AuthShell>
      <ResetPassword />
    </AuthShell>
  );
}
