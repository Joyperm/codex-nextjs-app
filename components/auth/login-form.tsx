"use client";

import Link from "next/link";
import { signIn } from "next-auth/react";
import { useRouter, useSearchParams } from "next/navigation";
import { FormEvent, useMemo, useState } from "react";

import { AuthCard } from "@/components/auth/auth-card";

export function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get("callbackUrl") ?? "/dashboard";
  const registered = searchParams.get("registered");

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isPending, setIsPending] = useState(false);

  const infoMessage = useMemo(() => {
    if (registered === "1") {
      return "Account created. Please sign in to continue.";
    }

    return null;
  }, [registered]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setIsPending(true);

    const result = await signIn("credentials", {
      email,
      password,
      redirect: false,
      callbackUrl,
    });

    setIsPending(false);

    if (!result || result.error) {
      setError("Invalid email or password.");
      return;
    }

    router.push(result.url ?? callbackUrl);
    router.refresh();
  }

  return (
    <AuthCard
      eyebrow="Sign in"
      title="Welcome back"
      description="Access your workspace with the credentials you created during registration. Your dashboard and protected routes will be available immediately after sign in."
      aside={
        <div className="space-y-4">
          <div>
            <p className="text-sm font-medium text-white">Fast return flow</p>
            <p className="mt-2 text-sm leading-7 text-emerald-50/78">
              Sign in and continue directly to your protected dashboard with the same session model used in production apps.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3 text-xs uppercase tracking-[0.22em] text-emerald-100/78">
            <div className="rounded-2xl border border-white/12 bg-white/8 px-3 py-4">
              JWT session
            </div>
            <div className="rounded-2xl border border-white/12 bg-white/8 px-3 py-4">
              Typed auth
            </div>
          </div>
        </div>
      }
      footer={
        <>
          Need an account?{" "}
          <Link className="font-medium text-emerald-700" href="/register">
            Create one here
          </Link>
          .
        </>
      }
    >
      <form className="space-y-5" onSubmit={handleSubmit}>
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
            placeholder="Enter your password"
            autoComplete="current-password"
            required
          />
        </label>

        {infoMessage ? (
          <p className="rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
            {infoMessage}
          </p>
        ) : null}

        {error ? (
          <p className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
            {error}
          </p>
        ) : null}

        <button
          className="w-full rounded-2xl bg-[linear-gradient(135deg,#172126_0%,#29424c_100%)] px-4 py-3.5 text-sm font-semibold text-white shadow-[0_16px_40px_rgba(23,33,38,0.18)] hover:-translate-y-0.5 hover:shadow-[0_20px_44px_rgba(23,33,38,0.24)] disabled:cursor-not-allowed disabled:opacity-60"
          type="submit"
          disabled={isPending}
        >
          {isPending ? "Signing in..." : "Sign in"}
        </button>

        <p className="text-center text-xs uppercase tracking-[0.24em] text-slate-400">
          Secure credential login
        </p>
      </form>
    </AuthCard>
  );
}
