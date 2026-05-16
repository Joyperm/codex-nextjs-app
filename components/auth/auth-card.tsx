import type { ReactNode } from "react";

type AuthCardProps = {
  eyebrow?: string;
  title: string;
  description: string;
  aside?: ReactNode;
  footer: ReactNode;
  children: ReactNode;
};

export function AuthCard({
  eyebrow = "Member access",
  title,
  description,
  aside,
  footer,
  children,
}: AuthCardProps) {
  return (
    <div className="glass-panel relative w-full max-w-[1120px] overflow-hidden rounded-[2rem] border border-border-soft">
      <div className="absolute inset-y-0 left-0 hidden w-[38%] bg-[linear-gradient(180deg,rgba(20,83,45,0.92)_0%,rgba(15,118,110,0.82)_100%)] lg:block" />
      <div className="absolute left-[38%] top-10 hidden h-40 w-40 rounded-full bg-white/10 blur-3xl lg:block" />
      <div className="relative grid lg:grid-cols-[0.85fr_1.15fr]">
        <div className="hidden px-10 py-12 text-white lg:flex lg:flex-col lg:justify-between">
          <div className="space-y-5">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-emerald-100/88">
              {eyebrow}
            </p>
            <div className="space-y-3">
              <h2 className="max-w-xs text-4xl font-semibold tracking-tight">
                Secure access for your product team.
              </h2>
              <p className="max-w-sm text-sm leading-7 text-emerald-50/78">
                A polished credential flow with clear states, strong hierarchy, and room to scale into a real product.
              </p>
            </div>
          </div>
          <div className="rounded-[1.5rem] border border-white/12 bg-white/8 p-5">
            {aside ?? (
              <div className="space-y-3">
                <p className="text-sm font-medium text-white">Production-minded foundations</p>
                <ul className="space-y-2 text-sm text-emerald-50/78">
                  <li>Credentials auth backed by Prisma</li>
                  <li>Protected routes with redirect handling</li>
                  <li>Validation, session typing, and test coverage</li>
                </ul>
              </div>
            )}
          </div>
        </div>

        <div className="bg-surface-strong px-6 py-8 sm:px-8 sm:py-10 lg:px-10 lg:py-12">
          <div className="mb-8 space-y-3">
            <p className="section-label">{eyebrow}</p>
            <h1 className="text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
              {title}
            </h1>
            <p className="max-w-lg text-sm leading-7 text-slate-600">{description}</p>
          </div>
          {children}
          <div className="mt-6 border-t border-border-soft pt-5 text-sm text-slate-600">
            {footer}
          </div>
        </div>
      </div>
    </div>
  );
}
