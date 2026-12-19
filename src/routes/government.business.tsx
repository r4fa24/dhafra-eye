import { createFileRoute } from "@tanstack/react-router";
import { Eye, MessageCircle, Phone, Store } from "lucide-react";

import { PageHeader, Panel, StatCard, StatGrid } from "@/components/dashboard/blocks";
import { DonutChart, formatNumber, RankList, TrendChart } from "@/components/dashboard/charts";
import { useDashboard } from "@/hooks/use-dashboard";
import { t } from "@/components/dhafra/i18n";

export const Route = createFileRoute("/government/business")({
  head: () => ({
    meta: [
      { title: "Local Business Impact — DHAFRA EYE Government Portal" },
      {
        name: "description",
        content:
          "Business profiles, profile views, phone and WhatsApp enquiries and the most discovered local businesses in Al Dhafra.",
      },
      { property: "og:title", content: "Local Business Impact — DHAFRA EYE Government Portal" },
      {
        property: "og:description",
        content:
          "How visitor discovery reaches date farms, restaurants, artisans and family businesses.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: BusinessImpact,
});

function BusinessImpact() {
  const data = useDashboard();
  const totals = data.totals;

  return (
    <>
      <PageHeader
        eyebrow={`${data.rangeLabel} · ${data.originLabel}`}
        title="Local Business Impact"
        description="How visitor discovery reaches date farms, restaurants, local products, artisans and family businesses across the region."
      />

      <StatGrid className="xl:grid-cols-4">
        <StatCard
          label="Total business profiles"
          value={totals.businessProfiles}
          note="Listed on DHAFRA EYE"
          icon={Store}
        />
        <StatCard
          label="Business profile views"
          value={totals.businessViews}
          note="Profiles opened by visitors"
          icon={Eye}
        />
        <StatCard
          label="Phone contact clicks"
          value={totals.phoneClicks}
          note="Taps on a business phone number"
          icon={Phone}
        />
        <StatCard
          label="WhatsApp enquiries"
          value={totals.whatsapp}
          note="Chats started with a business"
          icon={MessageCircle}
        />
      </StatGrid>

      <div className="grid gap-6 xl:grid-cols-2">
        <Panel title="Business profile views" description="Profiles opened each month">
          <TrendChart
            data={data.timeline}
            series={[{ key: "businessViews", label: "Profile views" }]}
          />
        </Panel>
        <Panel
          title="Enquiries by channel"
          description={t("{count} enquiries in total", {
            count: formatNumber(totals.businessEnquiries),
          })}
        >
          <TrendChart
            variant="bar"
            stacked
            data={data.timeline}
            series={[
              { key: "phoneClicks", label: "Phone contact clicks" },
              { key: "whatsapp", label: "WhatsApp enquiries" },
            ]}
          />
        </Panel>
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        <Panel title="Popular business categories" description="Share of business profile views">
          <DonutChart
            data={data.businessCategories.map((c) => ({ name: c.name, value: c.views }))}
            totalLabel="profile views"
          />
          <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-3 border-t pt-5 text-sm sm:grid-cols-3">
            {data.businessCategories.map((c) => (
              <div key={c.name}>
                <dt className="truncate text-xs text-muted-foreground">{c.name}</dt>
                <dd className="mt-0.5 font-semibold tabular-nums">
                  {t("{count} profiles", { count: c.profiles })}
                </dd>
              </div>
            ))}
          </dl>
        </Panel>
        <Panel title="Most discovered businesses" description="Profile views by business">
          <RankList
            tone="palm"
            numbered
            items={data.topBusinesses.map((b) => ({
              name: b.name,
              value: b.views,
              detail: `${b.category} · ${b.place}`,
            }))}
          />
        </Panel>
      </div>
    </>
  );
}
