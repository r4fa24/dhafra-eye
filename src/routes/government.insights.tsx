import { createFileRoute } from "@tanstack/react-router";
import { Lightbulb, Sparkles } from "lucide-react";

import { PageHeader } from "@/components/dashboard/blocks";
import { formatNumber } from "@/components/dashboard/charts";
import { useDashboard } from "@/hooks/use-dashboard";
import { t } from "@/components/dhafra/i18n";

export const Route = createFileRoute("/government/insights")({
  head: () => ({
    meta: [
      { title: "AI Regional Insights — DHAFRA EYE Government Portal" },
      {
        name: "description",
        content:
          "Automatically generated regional insights and recommended opportunities for tourism development and community engagement in Al Dhafra.",
      },
      { property: "og:title", content: "AI Regional Insights — DHAFRA EYE Government Portal" },
      {
        property: "og:description",
        content: "What the region's engagement data is saying, and where the opportunities are.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: RegionalInsights,
});

function RegionalInsights() {
  const data = useDashboard();
  const totals = data.totals;
  const lead = data.insights[0];
  const rest = data.insights.slice(1);

  return (
    <>
      <PageHeader
        eyebrow={`${data.rangeLabel} · ${data.originLabel}`}
        title="AI Regional Insights"
        description="Insights generated automatically from the dashboard's figures. They update with the period and visitor group selected above."
      />

      {lead ? (
        <section className="overflow-hidden rounded-xl bg-charcoal text-ivory shadow-lift">
          <div className="grid gap-8 p-6 sm:p-10 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:items-center">
            <div>
              <p className="eyebrow inline-flex items-center gap-2 text-sand">
                <Sparkles className="size-4" />
                {t("Leading insight · {theme}", { theme: t(lead.theme) })}
              </p>
              <h2 className="mt-4 text-3xl font-semibold leading-tight sm:text-5xl">
                {lead.title}
              </h2>
              <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ivory/80">{lead.body}</p>
            </div>
            <div className="rounded-lg border border-ivory/15 p-6">
              <p className="font-display text-7xl font-semibold leading-none text-sand">
                {lead.metric}
              </p>
              <p className="mt-3 text-ivory/75">{t(lead.metricLabel)}</p>
              <p className="mt-6 border-t border-ivory/15 pt-4 text-sm text-ivory/60">
                {t(
                  "Based on {destinations} destination views, {itineraries} itineraries and {events} event discoveries.",
                  {
                    destinations: formatNumber(totals.destinationViews),
                    itineraries: formatNumber(totals.itineraries),
                    events: formatNumber(totals.eventsDiscovered),
                  },
                )}
              </p>
            </div>
          </div>
        </section>
      ) : null}

      <section
        aria-label={t("Generated insights")}
        className="grid gap-6 md:grid-cols-2 xl:grid-cols-3"
      >
        {rest.map((insight) => (
          <article
            key={insight.title}
            className="flex flex-col rounded-xl border bg-card p-6 shadow-soft"
          >
            <p className="eyebrow text-amber">{t(insight.theme)}</p>
            <h2 className="mt-3 text-2xl font-semibold leading-snug">{t(insight.title)}</h2>
            <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
              {t(insight.body)}
            </p>
            <div className="mt-5 border-t pt-4">
              <p className="font-display text-4xl font-semibold leading-none text-palm">
                {insight.metric}
              </p>
              <p className="mt-1.5 text-xs text-muted-foreground">{t(insight.metricLabel)}</p>
            </div>
          </article>
        ))}
      </section>

      <section
        aria-labelledby="opportunities"
        className="rounded-xl border bg-card p-6 shadow-soft sm:p-8"
      >
        <p className="eyebrow text-amber">{t("Recommended opportunities")}</p>
        <h2 id="opportunities" className="mt-2 text-3xl font-semibold sm:text-4xl">
          {t("Where the region can grow next")}
        </h2>
        <p className="mt-2 max-w-2xl text-muted-foreground">
          {t(
            "Suggestions for regional tourism development and community engagement, drawn from the insights above.",
          )}
        </p>
        <ol className="mt-6 divide-y">
          {data.opportunities.map((item, index) => (
            <li
              key={item.title}
              className="grid grid-cols-[auto_minmax(0,1fr)] gap-4 py-5 last:pb-0 sm:gap-6"
            >
              <span className="flex size-10 items-center justify-center rounded-full bg-accent text-palm">
                <Lightbulb className="size-5" />
              </span>
              <div>
                <p className="text-xs font-semibold text-terracotta">
                  {String(index + 1).padStart(2, "0")} · {t(item.area)}
                </p>
                <h3 className="mt-1 text-2xl font-semibold leading-snug">{t(item.title)}</h3>
                <p className="mt-1.5 max-w-3xl text-sm leading-relaxed text-muted-foreground">
                  {t(item.body)}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
