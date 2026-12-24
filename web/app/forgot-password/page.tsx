import type { Metadata } from "next";
import { AuthShell } from "@/components/auth/auth-shell";
import { ForgotPassword } from "@/components/auth/password-forms";

export const metadata: Metadata = { title: "Reset password" };

export default function Page() {
  return (
    <AuthShell>
      <ForgotPassword />
    </AuthShell>
  );
}
