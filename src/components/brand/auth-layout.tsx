import { Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import type { ReactNode } from "react";

import { BrandLockup, TAGLINE } from "@/components/brand/brand";
import { LanguageSwitcher, t, useLang } from "@/components/dhafra/i18n";
import { cn } from "@/lib/utils";

type Props = {
  eyebrow: string;
  title: string;
  description: string;
  /** Visual side panel: a photo for visitors, a calm green panel for government. */
  panel: ReactNode;
  panelClassName?: string;
  languageSupport?: boolean;
  children: ReactNode;
};

export function AuthLayout({
  eyebrow,
  title,
  description,
  panel,
  panelClassName,
  languageSupport = false,
  children,
}: Props) {
  useLang();
  const text = (value: string) => (languageSupport ? t(value) : value);
  return (
    <div className="portal-theme grid min-h-screen bg-background lg:grid-cols-[1.05fr_1fr]">
      <aside className={cn("relative h-44 overflow-hidden sm:h-56 lg:h-auto", panelClassName)}>
        {panel}
      </aside>

      <main className="flex flex-col px-6 py-8 sm:px-12 lg:px-16 lg:py-12">
        <div className="flex items-center justify-between gap-4">
          <Link to="/" aria-label={text("DHAFRA EYE home")}>
            <BrandLockup />
          </Link>
          {languageSupport ? <LanguageSwitcher /> : null}
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="size-4" />
            <span className="hidden sm:inline">{text("All portals")}</span>
            <span className="sm:hidden">{text("Back")}</span>
          </Link>
        </div>

        <div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center py-10">
          <p className="eyebrow text-amber">{text(eyebrow)}</p>
          <h1 className="mt-3 text-4xl font-semibold leading-tight sm:text-5xl">{text(title)}</h1>
          <p className="mt-3 text-base leading-relaxed text-muted-foreground">
            {text(description)}
          </p>
          <div className="mt-8">{children}</div>
        </div>

        <p className="text-xs text-muted-foreground">{text(TAGLINE)}</p>
      </main>
    </div>
  );
}

export function Field({
  label,
  hint,
  error,
  translate = false,
  htmlFor,
  children,
}: {
  label: string;
  hint?: string;
  error?: string | undefined;
  translate?: boolean;
  htmlFor: string;
  children: ReactNode;
}) {
  useLang();
  const text = (value: string) => (translate ? t(value) : value);
  return (
    <div className="space-y-2">
      <div className="flex items-baseline justify-between gap-3">
        <label htmlFor={htmlFor} className="text-sm font-semibold">
          {text(label)}
        </label>
        {hint ? <span className="text-xs text-muted-foreground">{text(hint)}</span> : null}
      </div>
      {children}
      {error ? (
        <p role="alert" className="text-sm text-destructive">
          {text(error)}
        </p>
      ) : null}
    </div>
  );
}
