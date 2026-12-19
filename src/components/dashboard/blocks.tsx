import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

import { formatNumber } from "@/components/dashboard/charts";
import { cn } from "@/lib/utils";
import { t, useLang } from "@/components/dhafra/i18n";

export function PageHeader({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  useLang();
  return (
    <header className="max-w-3xl">
      <p className="eyebrow text-amber">{t(eyebrow)}</p>
      <h1 className="mt-2 text-4xl font-semibold leading-tight sm:text-5xl">{t(title)}</h1>
      <p className="mt-3 text-base leading-relaxed text-muted-foreground">{t(description)}</p>
    </header>
  );
}

export function StatCard({
  label,
  value,
  note,
  icon: Icon,
}: {
  label: string;
  value: number | string;
  note?: string;
  icon?: LucideIcon;
}) {
  useLang();
  return (
    <div className="rounded-xl border bg-card p-5 shadow-soft">
      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3">
        <p className="text-sm font-medium text-muted-foreground">{t(label)}</p>
        {Icon ? (
          <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-accent text-palm">
            <Icon className="size-4" />
          </span>
        ) : null}
      </div>
      <p className="mt-3 font-display text-4xl font-semibold lining-nums tabular-nums leading-none">
        {typeof value === "number" ? formatNumber(value) : value}
      </p>
      {note ? <p className="mt-2 text-xs text-muted-foreground">{t(note)}</p> : null}
    </div>
  );
}

export function StatGrid({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn("grid gap-4 sm:grid-cols-2 xl:grid-cols-3", className)}>{children}</div>
  );
}

export function Panel({
  title,
  description,
  action,
  className,
  children,
}: {
  title: string;
  description?: string;
  action?: ReactNode;
  className?: string;
  children: ReactNode;
}) {
  useLang();
  return (
    <section className={cn("min-w-0 rounded-xl border bg-card p-5 shadow-soft sm:p-6", className)}>
      <div className="mb-5 grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3">
        <div className="min-w-0">
          <h2 className="text-2xl font-semibold leading-tight">{t(title)}</h2>
          {description ? (
            <p className="mt-1 text-sm text-muted-foreground">{t(description)}</p>
          ) : null}
        </div>
        {action}
      </div>
      {children}
    </section>
  );
}
