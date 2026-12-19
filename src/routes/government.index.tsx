import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  CalendarDays,
  Gift,
  MessageCircle,
  Route as RouteIcon,
  UserCheck,
  UsersRound,
} from "lucide-react";

import { PageHeader, Panel, StatCard, StatGrid } from "@/components/dashboard/blocks";
import { RankList, TrendChart } from "@/components/dashboard/charts";
import { RegionMap } from "@/components/dashboard/region-map";
import { ACTIVITY_FEED } from "@/data/dashboard";
import { useDashboard } from "@/hooks/use-dashboard";
import { firstName, useProfile } from "@/lib/profile";
import { t } from "@/components/dhafra/i18n";

export const Route = createFileRoute("/government/")({
  head: () => ({
    meta: [
      { title: "Overview — DHAFRA EYE Government Portal" },
      {
        name: "description",
        content:
          "Regional overview of visitor engagement, destinations, events and business enquiries across Al Dhafra.",
      },
      { property: "og:title", content: "Overview — DHAFRA EYE Government Portal" },
      {
        property: "og:description",
        content:
          "Visitor engagement, destinations, events and local business activity across Al Dhafra.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Overview,
});

function Overview() {
  const data = useDashboard();
  const search = Route.useSearch();
  const { profile } = useProfile("government");
  const name = firstName(profile?.name);
  const totals = data.totals;

  return (
    <>
      <PageHeader
        eyebrow={`${data.rangeLabel} · ${data.originLabel}`}
        title={name ? t("Welcome, {name}", { name }) : t("Welcome")}
        description="A regional view of how visitors discover Al Dhafra — its destinations, festivals, local businesses and communities."
      />

      <StatGrid>
        <StatCard
          label="Registered Visitors"
          value={totals.registeredVisitors}
          note="Joined DHAFRA EYE in this period"
          icon={UsersRound}
        />
        <StatCard
          label="Active Visitors"
          value={totals.activeVisitors}
          note="Active in the latest month"
          icon={UserCheck}
        />
        <StatCard
          label="AI Itineraries Generated"
          value={totals.itineraries}
          note="Personal trip plans created"
          icon={RouteIcon}
        />
        <StatCard
          label="Events Discovered"
          value={totals.eventsDiscovered}
          note="Event and festival pages opened"
          icon={CalendarDays}
        />
        <StatCard
          label="Business Enquiries"
          value={totals.businessEnquiries}
          note="Phone and WhatsApp contacts"
          icon={MessageCircle}
        />
        <StatCard
          label="Pass Points Redeemed"
          value={totals.pointsRedeemed}
          note={t("{share}% of points earned", { share: data.redemptionRate })}
          icon={Gift}
        />
      </StatGrid>

      <div className="grid gap-6 xl:grid-cols-3">
        <Panel
          title="Visitor engagement over time"
          description="Active visitors and new registrations each month"
          className="xl:col-span-2"
        >
          <TrendChart
            data={data.timeline}
            series={[
              { key: "active", label: "Active visitors" },
              { key: "registrations", label: "New registrations" },
            ]}
            className="h-72"
          />
        </Panel>
        <Panel title="Destination popularity" description="Destination page views">
          <RankList
            items={data.destinations.map((d) => ({ name: d.name, value: d.views }))}
            numbered
          />
        </Panel>
      </div>

      <div className="grid gap-6 xl:grid-cols-3">
        <Panel
          title="Regional map"
          description="The seven featured destinations, sized by visitor interest"
          className="xl:col-span-2"
          action={
            <Link
              to="/government/destinations"
              search={search}
              className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-palm hover:underline"
            >
              {t("Explore")}
              <ArrowRight className="size-4" />
            </Link>
          }
        >
          <RegionMap
            points={data.destinations.map((d) => ({
              id: d.id,
              name: d.name,
              lon: d.lon,
              lat: d.lat,
              value: d.views,
            }))}
          />
        </Panel>
        <Panel title="Event engagement" description="Most discovered events and festivals">
          <RankList
            tone="terracotta"
            items={data.events.slice(0, 6).map((e) => ({
              name: e.name,
              value: e.views,
              detail: `${e.location} · ${e.season}`,
            }))}
          />
        </Panel>
      </div>

      <div className="grid gap-6 xl:grid-cols-3">
        <Panel
          title="Business enquiries"
          description="Contacts sent to local businesses"
          className="xl:col-span-2"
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
        <Panel title="Recent platform activity" description="Latest activity across the platform">
          <ul className="divide-y">
            {ACTIVITY_FEED.map((item) => (
              <li key={item.text} className="py-3 first:pt-0 last:pb-0">
                <p className="text-sm leading-snug">{t(item.text)}</p>
                <p className="mt-1 text-xs text-muted-foreground">
                  {t(item.area)} · {t(item.time)}
                </p>
              </li>
            ))}
          </ul>
        </Panel>
      </div>
    </>
  );
}
