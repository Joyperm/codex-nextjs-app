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
    <main className="app-shell min-h-screen bg-[linear-gradient(180deg,#122028_0%,#162a31_52%,#1b3431_100%)] px-4 py-8 text-slate-50 sm:px-6 lg:px-10 lg:py-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-8">
        <header className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-[linear-gradient(135deg,rgba(255,255,255,0.08)_0%,rgba(255,255,255,0.03)_100%)] p-8 shadow-[0_24px_70px_rgba(0,0,0,0.24)] backdrop-blur md:p-10">
          <div className="absolute right-0 top-0 h-56 w-56 rounded-full bg-emerald-400/16 blur-3xl" />
          <div className="relative flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl space-y-5">
              <p className="text-sm uppercase tracking-[0.28em] text-emerald-300">
                Protected route
              </p>
              <div className="space-y-3">
                <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
                  Welcome back, {session.user.name ?? "member"}
                </h1>
                <p className="max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
                  Your authenticated workspace is live. This screen confirms the login flow, protected route behavior, and session wiring are all working together cleanly.
                </p>
              </div>
            </div>
            <div className="flex flex-col gap-4 lg:items-end">
              <div className="rounded-[1.5rem] border border-white/10 bg-black/10 px-5 py-4 text-sm text-slate-200">
                Signed in as <span className="font-semibold text-white">{session.user.email}</span>
              </div>
              <SignOutButton />
            </div>
          </div>
        </header>

        <section className="grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
          <article className="rounded-[1.75rem] border border-white/10 bg-white/6 p-6 shadow-[0_20px_50px_rgba(0,0,0,0.16)] backdrop-blur">
            <p className="text-sm uppercase tracking-[0.24em] text-emerald-300">
              Workspace summary
            </p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-[1.25rem] border border-white/8 bg-black/10 p-5">
                <p className="text-sm text-slate-400">Session strategy</p>
                <p className="mt-3 text-lg font-medium text-white">JWT credentials flow</p>
                <p className="mt-2 text-sm leading-7 text-slate-300">
                  Lightweight, typed, and ready for app-level route protection.
                </p>
              </div>
              <div className="rounded-[1.25rem] border border-white/8 bg-black/10 p-5">
                <p className="text-sm text-slate-400">Persistence layer</p>
                <p className="mt-3 text-lg font-medium text-white">Prisma on SQLite</p>
                <p className="mt-2 text-sm leading-7 text-slate-300">
                  Simple local persistence for development with a clean upgrade path later.
                </p>
              </div>
              <div className="rounded-[1.25rem] border border-white/8 bg-black/10 p-5 sm:col-span-2">
                <p className="text-sm text-slate-400">User ID</p>
                <p className="mt-3 break-all font-mono text-sm text-slate-100">{session.user.id}</p>
              </div>
            </div>
          </article>

          <aside className="rounded-[1.75rem] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.08)_0%,rgba(255,255,255,0.04)_100%)] p-6 shadow-[0_20px_50px_rgba(0,0,0,0.16)] backdrop-blur">
            <p className="text-sm uppercase tracking-[0.24em] text-emerald-300">
              Next steps
            </p>
            <div className="mt-6 space-y-4">
              <div className="rounded-[1.25rem] border border-white/8 bg-black/10 p-5">
                <p className="text-base font-medium text-white">Add profile and account settings</p>
                <p className="mt-2 text-sm leading-7 text-slate-300">
                  Extend the authenticated area with member preferences, profile editing, and richer account state.
                </p>
              </div>
              <div className="rounded-[1.25rem] border border-white/8 bg-black/10 p-5">
                <p className="text-base font-medium text-white">Upgrade security features</p>
                <p className="mt-2 text-sm leading-7 text-slate-300">
                  Email verification, password reset, rate limiting, and audit-friendly session controls are natural next additions.
                </p>
              </div>
            </div>
          </aside>
        </section>
      </div>
    </main>
  );
}
