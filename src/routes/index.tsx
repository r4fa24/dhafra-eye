import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Landmark, UserRound } from "lucide-react";

import { BrandMark, TAGLINE } from "@/components/brand/brand";
import { HERO_IMAGE } from "@/data/destination-images";
import { LanguageSwitcher, t, useLang } from "@/components/dhafra/i18n";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "DHAFRA EYE — Visitor & Government Portal for Al Dhafra" },
      {
        name: "description",
        content:
          "Welcome to DHAFRA EYE. Discover Al Dhafra, explore opportunities and connect with the region through the Visitor and Government portals.",
      },
      { property: "og:title", content: "DHAFRA EYE — Visitor & Government Portal for Al Dhafra" },
      {
        property: "og:description",
        content: "Discover Al Dhafra. Explore opportunities. Connect with the region.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Landing,
});

function Landing() {
  useLang();
  return (
    <div className="portal-theme min-h-screen bg-background bg-dawn">
      <main className="mx-auto flex min-h-screen max-w-6xl flex-col px-5 py-10 sm:px-8 sm:py-14">
        <div className="flex justify-end">
          <LanguageSwitcher />
        </div>
        <section className="flex flex-col items-center text-center">
          <BrandMark priority className="w-56 sm:w-72 lg:w-80" />
          <p className="mt-6 font-display text-4xl font-semibold tracking-[0.1em] sm:text-5xl">
            DHAFRA EYE
          </p>
          <p
            lang="ar"
            dir="rtl"
            className="mt-2 font-portal-arabic text-2xl text-foreground/80 sm:text-3xl"
          >
            عين الظفرة
          </p>
          <p className="eyebrow mt-5 text-amber">{t(TAGLINE)}</p>

          <span className="mt-10 h-px w-16 bg-sand" aria-hidden />

          <h1 className="mt-10 text-4xl font-semibold leading-tight sm:text-6xl">
            {t("Welcome to DHAFRA EYE")}
          </h1>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-muted-foreground">
            {t("Discover Al Dhafra. Explore opportunities. Connect with the region.")}
          </p>
        </section>

        <section
          aria-label={t("Choose a portal")}
          className="mt-12 grid gap-6 md:grid-cols-2 lg:mt-16 lg:gap-8"
        >
          <Link
            to="/visitor/sign-in"
            className="group flex flex-col overflow-hidden rounded-2xl border bg-card shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-lift focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring"
          >
            <div className="relative h-48 overflow-hidden sm:h-56">
              <img
                src={HERO_IMAGE}
                alt={t("Golden dunes, date palms and a desert fort in Al Dhafra")}
                width={1600}
                height={900}
                className="size-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <span className="absolute bottom-4 start-5 flex size-12 items-center justify-center rounded-full bg-ivory text-terracotta shadow-soft">
                <UserRound className="size-5" />
              </span>
            </div>
            <div className="flex flex-1 flex-col p-6 sm:p-8">
              <p className="eyebrow text-terracotta">{t("For travellers")}</p>
              <h2 className="mt-2 text-3xl font-semibold sm:text-4xl">{t("Visitor Portal")}</h2>
              <p className="mt-3 flex-1 leading-relaxed text-muted-foreground">
                {t("Discover destinations, events and experiences across Al Dhafra.")}
              </p>
              <span className="mt-7 inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-terracotta px-6 text-sm font-semibold text-ivory transition-colors group-hover:bg-terracotta/90">
                {t("Enter Visitor Portal")}
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </span>
            </div>
          </Link>

          <Link
            to="/government/sign-in"
            className="government-portal-card group flex flex-col overflow-hidden rounded-2xl bg-palm text-ivory shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-lift focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring"
          >
            <div className="relative h-48 overflow-hidden sm:h-56">
              <InsightPattern />
              <span className="absolute bottom-4 start-5 flex size-12 items-center justify-center rounded-full bg-sand text-charcoal shadow-soft">
                <Landmark className="size-5" />
              </span>
            </div>
            <div className="flex flex-1 flex-col p-6 sm:p-8">
              <p className="eyebrow">{t("For regional stakeholders")}</p>
              <h2 className="mt-2 text-3xl font-semibold sm:text-4xl">{t("Government Portal")}</h2>
              <p className="mt-3 flex-1 leading-relaxed text-ivory/90">
                {t("Access regional insights, visitor engagement and community impact.")}
              </p>
              <span className="mt-7 inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-ivory px-6 text-sm font-semibold text-charcoal transition-colors group-hover:bg-sand">
                {t("Enter Government Portal")}
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </span>
            </div>
          </Link>
        </section>

        <footer className="mt-auto pt-14 text-center text-xs text-muted-foreground">
          DHAFRA EYE · عين الظفرة · {t(TAGLINE)}
        </footer>
      </main>
    </div>
  );
}

/** Quiet dune-line and bar motif for the government card. */
function InsightPattern() {
  const bars = [38, 52, 44, 66, 58, 82, 74, 96, 88, 112, 104, 128];
  return (
    <svg
      viewBox="0 0 480 220"
      preserveAspectRatio="xMidYMid slice"
      className="size-full"
      aria-hidden
    >
      {[60, 96, 132, 168].map((y, i) => (
        <path
          key={y}
          d={`M-10 ${y} C 90 ${y - 34}, 190 ${y + 26}, 290 ${y - 8} S 430 ${y - 26}, 500 ${y + 6}`}
          fill="none"
          className="stroke-sand"
          strokeWidth={1}
          opacity={0.22 + i * 0.06}
        />
      ))}
      {bars.map((h, i) => (
        <rect
          key={i}
          x={196 + i * 22}
          y={196 - h}
          width={10}
          height={h}
          rx={2}
          className="fill-sand transition-opacity duration-500 group-hover:opacity-60"
          opacity={0.18 + i * 0.03}
        />
      ))}
      <path
        d="M201 150 L223 138 L245 144 L267 122 L289 128 L311 104 L333 110 L355 88 L377 94 L399 70 L421 76 L443 54"
        fill="none"
        className="stroke-ivory"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity={0.85}
      />
    </svg>
  );
}
