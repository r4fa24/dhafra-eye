import { createFileRoute, Link, Outlet, useLocation, useNavigate } from "@tanstack/react-router";
import { CalendarRange, LogOut, Menu, UsersRound } from "lucide-react";
import { useState } from "react";
import { z } from "zod";

import { BrandLockup } from "@/components/brand/brand";
import { DASHBOARD_NAV, DISCLAIMER } from "@/components/dashboard/nav";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/portal-ui/select";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "@/components/portal-ui/sheet";
import { ORIGINS, parseOrigin, parseRange, RANGES } from "@/data/dashboard";
import { clearProfile, useProfile } from "@/lib/profile";
import { cn } from "@/lib/utils";
import { LanguageSwitcher, t, useLang } from "@/components/dhafra/i18n";

const searchSchema = z.object({
  range: z.string().optional(),
  origin: z.string().optional(),
});

export const Route = createFileRoute("/government")({
  validateSearch: searchSchema,
  component: GovernmentLayout,
});

function GovernmentLayout() {
  const { lang } = useLang();
  const search = Route.useSearch();
  const navigate = useNavigate({ from: "/government" });
  const pathname = useLocation({ select: (location) => location.pathname }).replace(/\/$/, "");
  const current = DASHBOARD_NAV.find((item) => item.to === pathname) ?? DASHBOARD_NAV[0];
  const [menuOpen, setMenuOpen] = useState(false);
  const { profile } = useProfile("government");

  const range = parseRange(search.range);
  const origin = parseOrigin(search.origin);
  const setFilter = (patch: { range?: string; origin?: string }) =>
    void navigate({ to: current.to, search: (prev) => ({ ...prev, ...patch }), replace: true });

  const initials =
    profile?.name
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase() ?? "")
      .join("") || "G";

  const nav = (
    <nav
      aria-label={t("Dashboard sections")}
      className="flex-1 space-y-1 overflow-y-auto px-3 py-4"
    >
      {DASHBOARD_NAV.map((item) => {
        const active = item.to === current.to;
        return (
          <Link
            key={item.to}
            to={item.to}
            search={search}
            onClick={() => setMenuOpen(false)}
            aria-current={active ? "page" : undefined}
            className={cn(
              "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
              active
                ? "bg-sidebar-primary text-sidebar-primary-foreground"
                : "text-sidebar-foreground/75 hover:bg-sidebar-accent hover:text-sidebar-foreground",
            )}
          >
            <item.icon className="size-4 shrink-0" />
            <span className="truncate">{t(item.label)}</span>
          </Link>
        );
      })}
    </nav>
  );

  const sidebar = (
    <div className="flex h-full flex-col bg-sidebar text-sidebar-foreground">
      <div className="border-b border-sidebar-border px-5 py-5">
        <Link to="/" aria-label="DHAFRA EYE home">
          <BrandLockup tone="light" />
        </Link>
        <p className="eyebrow mt-4 text-sand/80">{t("Government Portal")}</p>
      </div>
      {nav}
      <div className="border-t border-sidebar-border p-3">
        <Link
          to="/"
          onClick={() => clearProfile("government")}
          className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-sidebar-foreground/75 transition-colors hover:bg-sidebar-accent hover:text-sidebar-foreground"
        >
          <LogOut className="size-4" />
          {t("Exit dashboard")}
        </Link>
      </div>
    </div>
  );

  return (
    <div className="portal-theme min-h-screen bg-background lg:grid lg:grid-cols-[272px_minmax(0,1fr)]">
      <aside className="sticky top-0 hidden h-screen lg:block">{sidebar}</aside>

      <div className="flex min-h-screen min-w-0 flex-col">
        <header className="sticky top-0 z-30 border-b bg-background/90 backdrop-blur-md">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-3 px-4 py-3 sm:px-8">
            <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
              <SheetTrigger
                aria-label={t("Open menu")}
                className="flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-lg border bg-card lg:hidden"
              >
                <Menu className="size-5" />
              </SheetTrigger>
              <SheetContent
                side={lang === "ar" ? "right" : "left"}
                className="portal-theme government-mobile-drawer w-72 border-sidebar-border bg-sidebar p-0 text-sidebar-foreground"
              >
                <SheetTitle className="sr-only">{t("Dashboard menu")}</SheetTitle>
                <SheetDescription className="sr-only">
                  {t("Choose a dashboard section")}
                </SheetDescription>
                {sidebar}
              </SheetContent>
            </Sheet>

            <div className="min-w-0 flex-1">
              <p className="truncate text-xs text-muted-foreground">
                {t("Al Dhafra regional intelligence")}
              </p>
              <p className="truncate font-display text-xl font-semibold leading-tight">
                {t(current.label)}
              </p>
            </div>

            <div className="order-last grid w-full grid-cols-2 gap-2 sm:order-none sm:flex sm:w-auto">
              <Select value={range} onValueChange={(value) => setFilter({ range: value })}>
                <SelectTrigger aria-label={t("Date range")} className="h-10 gap-2 bg-card sm:w-44">
                  <CalendarRange className="size-4 shrink-0 text-amber" />
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {RANGES.map((option) => (
                    <SelectItem key={option.key} value={option.key}>
                      {t(option.label)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select value={origin} onValueChange={(value) => setFilter({ origin: value })}>
                <SelectTrigger
                  aria-label={t("Visitor group")}
                  className="h-10 gap-2 bg-card sm:w-44"
                >
                  <UsersRound className="size-4 shrink-0 text-amber" />
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {ORIGINS.map((option) => (
                    <SelectItem key={option.key} value={option.key}>
                      {t(option.label)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="flex shrink-0 items-center gap-3">
              <LanguageSwitcher />
              <div className="hidden min-w-0 text-end md:block">
                <p className="max-w-44 truncate text-sm font-semibold">
                  {profile?.name ?? t("Guest")}
                </p>
                <p className="max-w-44 truncate text-xs text-muted-foreground">
                  {profile
                    ? [profile.designation, profile.department].filter(Boolean).join(" · ")
                    : t("Open access")}
                </p>
              </div>
              <span className="flex size-10 items-center justify-center rounded-full bg-palm text-sm font-semibold text-ivory">
                {initials}
              </span>
            </div>
          </div>
        </header>

        <main className="flex-1 px-4 py-8 sm:px-8 sm:py-10">
          <div className="mx-auto max-w-7xl space-y-8">
            <Outlet />
          </div>
        </main>

        <footer className="border-t px-4 py-5 sm:px-8">
          <p className="mx-auto max-w-7xl text-xs text-muted-foreground">{t(DISCLAIMER)}</p>
        </footer>
      </div>
    </div>
  );
}
