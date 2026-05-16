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
    <main className="flex min-h-screen items-center justify-center bg-[linear-gradient(135deg,#f0fdf4_0%,#ecfeff_45%,#eff6ff_100%)] px-6 py-16">
      <section className="w-full max-w-4xl rounded-[2rem] border border-slate-200/70 bg-white/85 p-10 shadow-[0_30px_100px_rgba(15,23,42,0.12)] backdrop-blur">
        <div className="grid gap-10 md:grid-cols-[1.2fr_0.8fr] md:items-end">
          <div className="space-y-6">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-700">
              Auth starter
            </p>
            <h1 className="max-w-2xl text-5xl font-semibold tracking-tight text-slate-950">
              NextAuth, Prisma, and SQLite are wired up and ready for your app.
            </h1>
            <p className="max-w-xl text-lg leading-8 text-slate-600">
              Register a new account, sign in with credentials, and land on a protected dashboard route.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <Link
              className="rounded-full bg-slate-950 px-6 py-3 text-center text-sm font-semibold text-white transition hover:bg-slate-800"
              href="/login"
            >
              Sign in
            </Link>
            <Link
              className="rounded-full bg-emerald-600 px-6 py-3 text-center text-sm font-semibold text-white transition hover:bg-emerald-500"
              href="/register"
            >
              Create account
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
