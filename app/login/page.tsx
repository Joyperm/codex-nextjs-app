import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";

import { LoginForm } from "@/components/auth/login-form";
import { authOptions } from "@/lib/auth";

export default async function LoginPage() {
  const session = await getServerSession(authOptions);

  if (session) {
    redirect("/dashboard");
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[radial-gradient(circle_at_top,#d1fae5,transparent_35%),linear-gradient(180deg,#f8fafc_0%,#ecfdf5_100%)] px-6 py-16">
      <LoginForm />
    </main>
  );
}
