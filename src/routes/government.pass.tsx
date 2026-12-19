import { createFileRoute } from "@tanstack/react-router";
import { Coins, Gift, Percent, Ticket } from "lucide-react";

import { PageHeader, Panel, StatCard, StatGrid } from "@/components/dashboard/blocks";
import { RankList, TrendChart } from "@/components/dashboard/charts";
import { useDashboard } from "@/hooks/use-dashboard";
import { t } from "@/components/dhafra/i18n";

export const Route = createFileRoute("/government/pass")({
  head: () => ({
    meta: [
      { title: "Dhafra Pass Insights — DHAFRA EYE Government Portal" },
      {
        name: "description",
        content:
          "Dhafra Pass registrations, points earned and redeemed, most viewed rewards and repeat engagement trends.",
      },
      { property: "og:title", content: "Dhafra Pass Insights — DHAFRA EYE Government Portal" },
      {
        property: "og:description",
        content: "How the Dhafra Pass rewards visitors and brings them back to local businesses.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PassInsights,
});

function PassInsights() {
  const data = useDashboard();
  const totals = data.totals;

  return (
    <>
      <PageHeader
        eyebrow={`${data.rangeLabel} · ${data.originLabel}`}
        title="Dhafra Pass Insights"
        description="How the Dhafra Pass rewards discovery and encourages visitors to return to the region and its businesses."
      />

      <StatGrid className="xl:grid-cols-4">
        <StatCard
          label="Pass registrations"
          value={totals.passRegistrations}
          note={t("{share}% of registered visitors", { share: data.passShare })}
          icon={Ticket}
        />
        <StatCard
          label="Points earned"
          value={totals.pointsEarned}
          note="Earned through visits and activities"
          icon={Coins}
        />
        <StatCard
          label="Points redeemed"
          value={totals.pointsRedeemed}
          note="Spent on rewards and offers"
          icon={Gift}
        />
        <StatCard
          label="Redemption rate"
          value={`${data.redemptionRate}%`}
          note="Of points earned"
          icon={Percent}
        />
      </StatGrid>

      <div className="grid gap-6 xl:grid-cols-2">
        <Panel title="Points earned and redeemed" description="Pass points each month">
          <TrendChart
            variant="bar"
            data={data.timeline}
            series={[
              { key: "pointsEarned", label: "Points earned" },
              { key: "pointsRedeemed", label: "Points redeemed" },
            ]}
          />
        </Panel>
        <Panel title="Pass registrations" description="New Dhafra Pass holders each month">
          <TrendChart
            data={data.timeline}
            series={[{ key: "passRegistrations", label: "Pass registrations" }]}
          />
        </Panel>
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        <Panel title="Most viewed rewards" description="Reward pages opened by pass holders">
          <RankList items={data.rewards} unit="views" numbered />
        </Panel>
        <Panel
          title="Popular participating business offers"
          description="Offers redeemed, by business category"
        >
          <RankList
            tone="palm"
            items={data.businessCategories
              .map((c) => ({ name: c.name, value: c.offers }))
              .sort((a, b) => b.value - a.value)}
            unit="redeemed"
            numbered
          />
        </Panel>
      </div>

      <Panel
        title="Repeat engagement trends"
        description="Share of pass holders who came back for another visit"
      >
        <TrendChart
          variant="line"
          unit="%"
          data={data.timeline}
          series={[{ key: "repeatRate", label: "Repeat visits (%)" }]}
        />
      </Panel>
    </>
  );
}
