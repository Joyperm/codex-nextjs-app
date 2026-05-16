import Link from "next/link";
import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";

import { authOptions } from "@/lib/auth";

export default async function Home() {
  const session = await getServerSession(authOptions);

  if (session) {
    redirect("/dashboard");
  }

  return (
    <main className="app-shell flex min-h-screen items-center justify-center px-4 py-8 sm:px-6 lg:px-10 lg:py-12">
      <section className="glass-panel relative w-full max-w-6xl overflow-hidden rounded-[2.4rem] border border-border-soft px-6 py-8 sm:px-10 sm:py-10 lg:px-14 lg:py-14">
        <div className="absolute -left-16 top-10 h-48 w-48 rounded-full bg-emerald-300/28 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-56 w-56 rounded-full bg-orange-300/22 blur-3xl" />

        <div className="relative grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <p className="section-label">Authentication platform</p>
              <h1 className="max-w-3xl text-5xl font-semibold tracking-tight text-slate-950 sm:text-6xl">
                A polished auth foundation for your next product.
              </h1>
              <p className="max-w-2xl text-lg leading-8 text-slate-600">
                NextAuth, Prisma, and SQLite are already connected. The experience now includes a refined landing page, premium auth screens, and a protected dashboard that feels ready for real users.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <article className="rounded-[1.5rem] border border-border-soft bg-white/70 p-5 shadow-[0_18px_40px_rgba(63,74,80,0.08)]">
                <p className="text-sm font-medium text-slate-900">Credential sign-in</p>
                <p className="mt-2 text-sm leading-7 text-slate-600">Clear login and registration states with inline feedback.</p>
              </article>
              <article className="rounded-[1.5rem] border border-border-soft bg-white/70 p-5 shadow-[0_18px_40px_rgba(63,74,80,0.08)]">
                <p className="text-sm font-medium text-slate-900">Protected routing</p>
                <p className="mt-2 text-sm leading-7 text-slate-600">Secure redirects and session-aware server rendering.</p>
              </article>
              <article className="rounded-[1.5rem] border border-border-soft bg-white/70 p-5 shadow-[0_18px_40px_rgba(63,74,80,0.08)]">
                <p className="text-sm font-medium text-slate-900">Test baseline</p>
                <p className="mt-2 text-sm leading-7 text-slate-600">Vitest coverage for auth helpers and validation logic.</p>
              </article>
            </div>
          </div>

          <div className="space-y-5 rounded-[2rem] border border-border-soft bg-[linear-gradient(180deg,rgba(255,255,255,0.76)_0%,rgba(255,255,255,0.94)_100%)] p-6 shadow-[0_24px_60px_rgba(63,74,80,0.12)] sm:p-8">
            <div className="space-y-3">
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500">
                Ready to continue
              </p>
              <h2 className="text-3xl font-semibold tracking-tight text-slate-950">
                Choose how you want to enter the app
              </h2>
              <p className="text-sm leading-7 text-slate-600">
                Start with sign in if you already have credentials, or create a new account and land directly in the authenticated experience.
              </p>
            </div>

            <div className="grid gap-3">
              <Link
                className="rounded-full bg-[linear-gradient(135deg,#172126_0%,#29424c_100%)] px-6 py-3.5 text-center text-sm font-semibold text-white shadow-[0_16px_36px_rgba(23,33,38,0.18)] hover:-translate-y-0.5"
                href="/login"
              >
                Sign in
              </Link>
              <Link
                className="rounded-full bg-[linear-gradient(135deg,#14532d_0%,#0f766e_100%)] px-6 py-3.5 text-center text-sm font-semibold text-white shadow-[0_16px_36px_rgba(20,83,45,0.18)] hover:-translate-y-0.5"
                href="/register"
              >
                Create account
              </Link>
            </div>

            <div className="rounded-[1.5rem] border border-dashed border-slate-300 bg-[#f8f6ef] px-5 py-4 text-sm leading-7 text-slate-600">
              Ideal next additions: account settings, email verification, password reset, and a richer dashboard once your product model is ready.
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
