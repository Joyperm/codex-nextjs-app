import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";

import { RegisterForm } from "@/components/auth/register-form";
import { authOptions } from "@/lib/auth";

export default async function RegisterPage() {
  const session = await getServerSession(authOptions);

  if (session) {
    redirect("/dashboard");
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[radial-gradient(circle_at_top,#bfdbfe,transparent_30%),linear-gradient(180deg,#eff6ff_0%,#f8fafc_100%)] px-6 py-16">
      <RegisterForm />
    </main>
  );
}
