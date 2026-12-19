import { createFileRoute } from "@tanstack/react-router";
import { Bookmark, CalendarDays, Route as RouteIcon, Star } from "lucide-react";

import { PageHeader, Panel, StatCard, StatGrid } from "@/components/dashboard/blocks";
import { DonutChart, formatNumber, RankList, TrendChart } from "@/components/dashboard/charts";
import { useDashboard } from "@/hooks/use-dashboard";
import { t } from "@/components/dhafra/i18n";

export const Route = createFileRoute("/government/events")({
  head: () => ({
    meta: [
      { title: "Events & Festivals — DHAFRA EYE Government Portal" },
      {
        name: "description",
        content:
          "Most viewed events, festival engagement, popular activities and discovery trends for Al Dhafra's events and festivals.",
      },
      { property: "og:title", content: "Events & Festivals — DHAFRA EYE Government Portal" },
      {
        property: "og:description",
        content: "How visitors discover and engage with Al Dhafra's festivals.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: EventsFestivals,
});

function EventsFestivals() {
  const data = useDashboard();
  const saves = data.events.reduce((a, e) => a + e.saves, 0);
  const adds = data.events.reduce((a, e) => a + e.itineraryAdds, 0);
  const leaders = data.events.slice(0, 4);
  const top = data.events[0];

  return (
    <>
      <PageHeader
        eyebrow={`${data.rangeLabel} · ${data.originLabel}`}
        title="Events & Festivals"
        description="How visitors discover Al Dhafra's festivals and heritage events, and which activities hold their interest."
      />

      <StatGrid className="xl:grid-cols-4">
        <StatCard
          label="Events discovered"
          value={data.totals.eventsDiscovered}
          note="Event and festival pages opened"
          icon={CalendarDays}
        />
        <StatCard
          label="Events saved"
          value={saves}
          note="Saved for later by visitors"
          icon={Bookmark}
        />
        <StatCard
          label="Added to itineraries"
          value={adds}
          note="Events included in trip plans"
          icon={RouteIcon}
        />
        <StatCard
          label="Most viewed event"
          value={top?.name ?? "—"}
          note={top ? t("{count} discoveries", { count: formatNumber(top.views) }) : ""}
          icon={Star}
        />
      </StatGrid>

      <div className="grid gap-6 xl:grid-cols-2">
        <Panel title="Most viewed events" description="Discoveries by event">
          <RankList
            tone="terracotta"
            numbered
            items={data.events.map((e) => ({
              name: e.name,
              value: e.views,
              detail: `${e.location} · ${e.season}`,
            }))}
          />
        </Panel>
        <Panel title="Event discovery trends" description="All event discoveries each month">
          <TrendChart
            data={data.timeline}
            series={[{ key: "events", label: "Events discovered" }]}
            className="h-72"
          />
        </Panel>
      </div>

      <Panel
        title="Festival engagement"
        description="How far visitors go after discovering each event"
      >
        <div className="overflow-x-auto">
          <table className="w-full min-w-[560px] text-start text-sm">
            <thead>
              <tr className="border-b text-xs text-muted-foreground">
                <th className="pb-3 font-medium">{t("Event")}</th>
                <th className="pb-3 font-medium">{t("Location")}</th>
                <th className="pb-3 text-end font-medium">{t("Discoveries")}</th>
                <th className="pb-3 text-end font-medium">{t("Saved")}</th>
                <th className="pb-3 text-end font-medium">{t("In itineraries")}</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {data.events.map((e) => (
                <tr key={e.id}>
                  <td className="py-3 pr-4 font-medium">{e.name}</td>
                  <td className="py-3 pr-4 text-muted-foreground">{e.location}</td>
                  <td className="py-3 text-end tabular-nums">{formatNumber(e.views)}</td>
                  <td className="py-3 text-end tabular-nums">{formatNumber(e.saves)}</td>
                  <td className="py-3 text-end tabular-nums">{formatNumber(e.itineraryAdds)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>

      <div className="grid gap-6 xl:grid-cols-2">
        <Panel title="Visitor interest by event" description="Share of all event discoveries">
          <DonutChart
            data={data.events.map((e) => ({ name: e.name, value: e.views }))}
            totalLabel="discoveries"
          />
        </Panel>
        <Panel title="Popular activities" description="Festival activities visitors open most">
          <RankList items={data.activities} unit="views" />
        </Panel>
      </div>

      <Panel
        title="Event engagement over time"
        description="Monthly discoveries of the four leading events"
      >
        <TrendChart
          variant="bar"
          stacked
          data={data.eventTimeline}
          series={leaders.map((e) => ({ key: e.id, label: e.name }))}
          className="h-80"
        />
      </Panel>
    </>
  );
}
