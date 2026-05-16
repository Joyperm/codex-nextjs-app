"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";

import { AuthCard } from "@/components/auth/auth-card";

export function RegisterForm() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isPending, setIsPending] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setIsPending(true);

    const response = await fetch("/api/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name,
        email,
        password,
      }),
    });

    const data = (await response.json()) as { message?: string };
    setIsPending(false);

    if (!response.ok) {
      setError(data.message ?? "Unable to create your account.");
      return;
    }

    router.push("/login?registered=1");
    router.refresh();
  }

  return (
    <AuthCard
      eyebrow="Create account"
      title="Create your account"
      description="Set up your account with a clean onboarding flow backed by Prisma and SQLite, ready to grow into a full product experience."
      aside={
        <div className="space-y-4">
          <div>
            <p className="text-sm font-medium text-white">A strong first-run experience</p>
            <p className="mt-2 text-sm leading-7 text-emerald-50/78">
              Clear validation, immediate feedback, and a direct path into authenticated parts of the app.
            </p>
          </div>
          <div className="rounded-[1.25rem] border border-white/12 bg-white/8 p-4 text-sm leading-7 text-emerald-50/78">
            Designed to feel trustworthy from the very first interaction.
          </div>
        </div>
      }
      footer={
        <>
          Already registered?{" "}
          <Link className="font-medium text-emerald-700" href="/login">
            Sign in instead
          </Link>
          .
        </>
      }
    >
      <form className="space-y-5" onSubmit={handleSubmit}>
        <label className="block space-y-2">
          <span className="text-sm font-medium text-slate-700">Name</span>
          <input
            className="w-full rounded-2xl border border-border-soft bg-white/80 px-4 py-3.5 text-slate-950 shadow-[inset_0_1px_0_rgba(255,255,255,0.8)] outline-none focus:border-accent focus:bg-white focus:shadow-[0_0_0_4px_rgba(15,118,110,0.12)]"
            type="text"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Jane Doe"
            autoComplete="name"
            required
          />
        </label>

        <label className="block space-y-2">
          <span className="text-sm font-medium text-slate-700">Email</span>
          <input
            className="w-full rounded-2xl border border-border-soft bg-white/80 px-4 py-3.5 text-slate-950 shadow-[inset_0_1px_0_rgba(255,255,255,0.8)] outline-none focus:border-accent focus:bg-white focus:shadow-[0_0_0_4px_rgba(15,118,110,0.12)]"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="you@example.com"
            autoComplete="email"
            required
          />
        </label>

        <label className="block space-y-2">
          <span className="text-sm font-medium text-slate-700">Password</span>
          <input
            className="w-full rounded-2xl border border-border-soft bg-white/80 px-4 py-3.5 text-slate-950 shadow-[inset_0_1px_0_rgba(255,255,255,0.8)] outline-none focus:border-accent focus:bg-white focus:shadow-[0_0_0_4px_rgba(15,118,110,0.12)]"
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="At least 8 characters"
            autoComplete="new-password"
            minLength={8}
            required
          />
        </label>

        {error ? (
          <p className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
            {error}
          </p>
        ) : null}

        <button
          className="w-full rounded-2xl bg-[linear-gradient(135deg,#14532d_0%,#0f766e_100%)] px-4 py-3.5 text-sm font-semibold text-white shadow-[0_16px_40px_rgba(20,83,45,0.18)] hover:-translate-y-0.5 hover:shadow-[0_20px_44px_rgba(20,83,45,0.24)] disabled:cursor-not-allowed disabled:opacity-60"
          type="submit"
          disabled={isPending}
        >
          {isPending ? "Creating account..." : "Create account"}
        </button>

        <p className="text-center text-xs uppercase tracking-[0.24em] text-slate-400">
          Passwords are stored as hashes
        </p>
      </form>
    </AuthCard>
  );
}
