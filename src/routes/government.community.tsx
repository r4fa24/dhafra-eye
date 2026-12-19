import { createFileRoute } from "@tanstack/react-router";
import { HandHeart, HeartHandshake, Sparkles, Star, UsersRound } from "lucide-react";

import { PageHeader, Panel, StatCard, StatGrid } from "@/components/dashboard/blocks";
import { DonutChart, formatNumber, RankList, TrendChart } from "@/components/dashboard/charts";
import { useDashboard } from "@/hooks/use-dashboard";
import { t } from "@/components/dhafra/i18n";

export const Route = createFileRoute("/government/community")({
  head: () => ({
    meta: [
      { title: "Youth & Community — DHAFRA EYE Government Portal" },
      {
        name: "description",
        content:
          "How DHAFRA EYE connects visitors with young local talent, volunteer opportunities and community life in Al Dhafra.",
      },
      { property: "og:title", content: "Youth & Community — DHAFRA EYE Government Portal" },
      {
        property: "og:description",
        content:
          "Youth engagement, volunteer opportunities, youth-led experiences and community participation.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: YouthCommunity,
});

function YouthCommunity() {
  const data = useDashboard();
  const totals = data.totals;

  return (
    <>
      <PageHeader
        eyebrow={`${data.rangeLabel} · ${data.originLabel}`}
        title="Youth & Community"
        description="How DHAFRA EYE connects visitors with young local talent and opens community opportunities across Al Dhafra."
      />

      <StatGrid className="xl:grid-cols-5">
        <StatCard
          label="Youth Committee profile views"
          value={totals.youthViews}
          note="Profiles opened by visitors"
          icon={Star}
        />
        <StatCard
          label="Youth engagement"
          value={totals.youthEngagement}
          note="Follows, messages and bookings"
          icon={Sparkles}
        />
        <StatCard
          label="Volunteer opportunities explored"
          value={totals.volunteer}
          note="Volunteer roles opened"
          icon={HandHeart}
        />
        <StatCard
          label="Youth-led experiences"
          value={totals.youthExperiences}
          note={t("{count} views", { count: formatNumber(totals.youthExperienceViews) })}
          icon={UsersRound}
        />
        <StatCard
          label="Community participants"
          value={totals.communityParticipants}
          note="Residents taking part"
          icon={HeartHandshake}
        />
      </StatGrid>

      <section
        aria-labelledby="featured-youth"
        className="rounded-xl bg-palm p-5 text-ivory shadow-soft sm:p-8"
      >
        <p className="eyebrow text-sand">{t("Young local talent")}</p>
        <h2 id="featured-youth" className="mt-2 text-3xl font-semibold sm:text-4xl">
          {t("Featured young local profiles")}
        </h2>
        <p className="mt-2 max-w-2xl text-ivory/75">
          {t(
            "Young people from across the region who host, guide and share Al Dhafra with visitors.",
          )}
        </p>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {data.youthProfiles.map((p) => (
            <li key={p.name} className="rounded-lg bg-ivory p-5 text-charcoal">
              <span className="flex size-12 items-center justify-center rounded-full bg-sand font-display text-lg font-semibold">
                {p.initials}
              </span>
              <p className="mt-4 font-display text-2xl font-semibold leading-tight">{t(p.name)}</p>
              <p className="mt-1 text-sm text-muted-foreground">{p.role}</p>
              <p className="mt-4 flex items-baseline justify-between gap-2 border-t pt-3 text-sm">
                <span className="text-muted-foreground">{p.place}</span>
                <span className="font-semibold tabular-nums">
                  {t("{count} views", { count: formatNumber(p.views) })}
                </span>
              </p>
            </li>
          ))}
        </ul>
      </section>

      <div className="grid gap-6 xl:grid-cols-2">
        <Panel
          title="Youth engagement"
          description="Youth Committee profile views and interactions each month"
        >
          <TrendChart
            data={data.timeline}
            series={[
              { key: "youthViews", label: "Profile views" },
              { key: "youthEngagement", label: "Interactions" },
            ]}
          />
        </Panel>
        <Panel
          title="Volunteer opportunities explored"
          description="Volunteer roles visitors and residents open most"
        >
          <RankList tone="palm" items={data.volunteerTypes} unit="views" />
        </Panel>
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        <Panel
          title="Youth-led experiences"
          description="Experiences hosted by young people from the region"
        >
          <RankList
            tone="terracotta"
            items={data.youthExperiences.map((e) => ({
              name: e.name,
              value: e.views,
              detail: t("{count} experiences", { count: e.count }),
            }))}
            unit="views"
          />
        </Panel>
        <Panel title="Community participation" description="Residents taking part, by activity">
          <DonutChart data={data.communityTypes} totalLabel="participants" />
        </Panel>
      </div>
    </>
  );
}
