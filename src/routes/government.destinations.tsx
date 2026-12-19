import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";

import { PageHeader, Panel } from "@/components/dashboard/blocks";
import { formatNumber, RankList, TrendChart } from "@/components/dashboard/charts";
import { RegionMap } from "@/components/dashboard/region-map";
import { DESTINATION_IMAGES } from "@/data/destination-images";
import { useDashboard } from "@/hooks/use-dashboard";
import { cn } from "@/lib/utils";
import { t } from "@/components/dhafra/i18n";

export const Route = createFileRoute("/government/destinations")({
  validateSearch: z.object({ dest: z.string().optional() }),
  head: () => ({
    meta: [
      { title: "Destination Performance — DHAFRA EYE Government Portal" },
      {
        name: "description",
        content:
          "Views, rankings, interest trends and most explored experiences for the seven featured Al Dhafra destinations.",
      },
      { property: "og:title", content: "Destination Performance — DHAFRA EYE Government Portal" },
      {
        property: "og:description",
        content:
          "How Liwa, the Empty Quarter, Sir Bani Yas, Mirfa Coast, Madinat Zayed, Delma Island and Ghayathi Oasis perform.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: DestinationPerformance,
});

function DestinationPerformance() {
  const data = useDashboard();
  const { dest } = Route.useSearch();
  const navigate = Route.useNavigate();
  const selected = data.destinations.find((d) => d.id === dest) ?? data.destinations[0];
  const select = (id: string) =>
    void navigate({
      to: ".",
      search: (prev) => ({ ...prev, dest: id }),
      replace: true,
      resetScroll: false,
    });

  const leaders = data.destinations.slice(0, 4);
  const interestTrend = data.labels.map((label, i) => {
    const row: Record<string, string | number> = { label };
    leaders.forEach((d, index) => {
      row[`d${index}`] = d.trend[i]?.views ?? 0;
    });
    return row;
  });

  if (!selected) return null;

  return (
    <>
      <PageHeader
        eyebrow={`${data.rangeLabel} · ${data.originLabel}`}
        title="Destination Performance"
        description="How the seven featured destinations are being discovered. Select a destination on the map or in the ranking to see its own insights."
      />

      <div className="grid gap-6 xl:grid-cols-5">
        <Panel
          title="Regional engagement map"
          description="Pin size reflects destination views"
          className="xl:col-span-3"
        >
          <RegionMap
            points={data.destinations.map((d) => ({
              id: d.id,
              name: d.name,
              lon: d.lon,
              lat: d.lat,
              value: d.views,
            }))}
            selectedId={selected.id}
            onSelect={select}
          />
        </Panel>

        <Panel
          title="Popularity ranking"
          description={t("{count} destination views in total", {
            count: formatNumber(data.totals.destinationViews),
          })}
          className="xl:col-span-2"
        >
          <ol className="space-y-1.5">
            {data.destinations.map((d) => {
              const active = d.id === selected.id;
              return (
                <li key={d.id}>
                  <button
                    type="button"
                    onClick={() => select(d.id)}
                    aria-pressed={active}
                    className={cn(
                      "grid w-full cursor-pointer grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 rounded-lg border px-3 py-2.5 text-start text-sm transition-colors",
                      active
                        ? "border-palm bg-palm text-ivory"
                        : "border-transparent hover:bg-accent",
                    )}
                  >
                    <span
                      className={cn(
                        "w-5 font-display text-lg font-semibold",
                        active ? "text-sand" : "text-amber",
                      )}
                    >
                      {d.rank}
                    </span>
                    <span className="min-w-0">
                      <span className="block truncate font-semibold">{d.name}</span>
                      <span
                        className={cn(
                          "block text-xs",
                          active ? "text-ivory/70" : "text-muted-foreground",
                        )}
                      >
                        {t("{share}% of views", { share: d.share })}
                      </span>
                    </span>
                    <span className="tabular-nums">{formatNumber(d.views)}</span>
                  </button>
                </li>
              );
            })}
          </ol>
        </Panel>
      </div>

      <section
        aria-label={t("{destination} insights", { destination: selected.name })}
        className="overflow-hidden rounded-xl border bg-card shadow-soft"
      >
        <div className="grid lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
          <div className="relative min-h-56">
            <img
              key={selected.id}
              src={DESTINATION_IMAGES[selected.id]}
              alt={t("{destination}, Al Dhafra", { destination: selected.name })}
              width={1200}
              height={900}
              loading="lazy"
              className="absolute inset-0 size-full object-cover"
            />
          </div>
          <div className="p-5 sm:p-8">
            <p className="eyebrow text-amber">
              {t("Selected destination · Rank {rank} of {total}", {
                rank: selected.rank,
                total: data.destinations.length,
              })}
            </p>
            <div className="mt-2 flex flex-wrap items-baseline gap-x-4 gap-y-1">
              <h2 className="text-4xl font-semibold">{selected.name}</h2>
              <span
                lang="ar"
                dir="rtl"
                className="font-portal-arabic text-2xl text-muted-foreground"
              >
                {selected.arabic}
              </span>
            </div>
            <p className="mt-3 max-w-xl leading-relaxed text-muted-foreground">
              {selected.summary}
            </p>

            <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-4">
              {[
                ["Destination views", formatNumber(selected.views)],
                ["Share of views", `${selected.share}%`],
                ["In AI itineraries", formatNumber(selected.itineraries)],
                ["Peak month", selected.peakMonth],
              ].map(([label, value]) => (
                <div key={label}>
                  <dt className="text-xs text-muted-foreground">{t(label)}</dt>
                  <dd className="mt-1 font-display text-3xl font-semibold lining-nums tabular-nums leading-none">
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div className="grid gap-8 border-t p-5 sm:p-8 lg:grid-cols-2">
          <div className="min-w-0">
            <h3 className="text-2xl font-semibold">
              {t("Visitor interest in {destination}", { destination: selected.name })}
            </h3>
            <p className="mt-1 text-sm text-muted-foreground">
              {t("Monthly views · {change}% across the period", {
                change: `${selected.momentum >= 0 ? "+" : ""}${selected.momentum}`,
              })}
            </p>
            <TrendChart
              data={selected.trend}
              series={[{ key: "views", label: "Views" }]}
              className="mt-4 h-56"
            />
          </div>
          <div className="min-w-0">
            <h3 className="text-2xl font-semibold">{t("Most explored experiences")}</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              {t("What visitors open most in {destination}", { destination: selected.name })}
            </p>
            <div className="mt-5">
              <RankList tone="palm" items={selected.experiences} unit="views" />
            </div>
          </div>
        </div>
      </section>

      <Panel
        title="Visitor interest trends"
        description="Monthly views of the four leading destinations"
      >
        <TrendChart
          variant="line"
          data={interestTrend}
          series={leaders.map((d, index) => ({ key: `d${index}`, label: d.name }))}
          className="h-72"
        />
      </Panel>
    </>
  );
}
