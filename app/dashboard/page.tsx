import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";

import { SignOutButton } from "@/components/auth/sign-out-button";
import { authOptions } from "@/lib/auth";

export default async function DashboardPage() {
  const session = await getServerSession(authOptions);

  if (!session?.user) {
    redirect("/login");
  }

  return (
    <main className="min-h-screen bg-slate-950 px-6 py-12 text-slate-50">
      <div className="mx-auto flex max-w-4xl flex-col gap-8">
        <header className="flex flex-col gap-4 rounded-3xl border border-white/10 bg-white/5 p-8 md:flex-row md:items-center md:justify-between">
          <div className="space-y-2">
            <p className="text-sm uppercase tracking-[0.28em] text-emerald-300">
              Protected route
            </p>
            <h1 className="text-4xl font-semibold tracking-tight">
              Welcome, {session.user.name ?? "member"}
            </h1>
            <p className="text-slate-300">
              You are signed in with <span className="font-medium">{session.user.email}</span>.
            </p>
          </div>
          <SignOutButton />
        </header>

        <section className="grid gap-4 md:grid-cols-3">
          <article className="rounded-3xl border border-white/10 bg-white/5 p-6">
            <p className="text-sm text-slate-400">User ID</p>
            <p className="mt-2 break-all text-sm text-slate-100">{session.user.id}</p>
          </article>
          <article className="rounded-3xl border border-white/10 bg-white/5 p-6">
            <p className="text-sm text-slate-400">Session Strategy</p>
            <p className="mt-2 text-sm text-slate-100">JWT with NextAuth Credentials</p>
          </article>
          <article className="rounded-3xl border border-white/10 bg-white/5 p-6">
            <p className="text-sm text-slate-400">Database</p>
            <p className="mt-2 text-sm text-slate-100">Prisma on SQLite</p>
          </article>
        </section>
      </div>
    </main>
  );
}
