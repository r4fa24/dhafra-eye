import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  Pie,
  PieChart,
  XAxis,
  YAxis,
} from "recharts";

import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/portal-ui/chart";
import { cn } from "@/lib/utils";
import { formatNumber as localeNumber, t, useLang } from "@/components/dhafra/i18n";

export const PALETTE = [
  "var(--chart-1)",
  "var(--chart-2)",
  "var(--chart-3)",
  "var(--chart-4)",
  "var(--chart-5)",
  "var(--sea)",
  "var(--charcoal)",
];
const color = (index: number) => PALETTE[index % PALETTE.length] ?? "var(--chart-1)";

export const formatNumber = (value: number) => localeNumber(value);
const compact = (value: number) =>
  value >= 1000 ? `${(value / 1000).toFixed(value >= 10000 ? 0 : 1)}k` : String(value);

export type Series = { key: string; label: string };
type Row = Record<string, string | number>;

type TrendProps = {
  data: Row[];
  series: Series[];
  variant?: "area" | "line" | "bar";
  stacked?: boolean;
  unit?: string;
  className?: string;
};

/** Time-based chart (x axis = month). One component for area, line and bar views. */
export function TrendChart({
  data,
  series,
  variant = "area",
  stacked = false,
  unit = "",
  className,
}: TrendProps) {
  useLang();
  const config: ChartConfig = Object.fromEntries(
    series.map((s, i) => [s.key, { label: t(s.label), color: color(i) }]),
  );
  // An array (not a fragment): the chart library only reads direct children.
  const axes = [
    <CartesianGrid key="grid" vertical={false} strokeDasharray="3 3" />,
    <XAxis
      key="x"
      dataKey="label"
      tickFormatter={(value: string) => t(value)}
      tickLine={false}
      axisLine={false}
      tickMargin={8}
    />,
    <YAxis
      key="y"
      tickLine={false}
      axisLine={false}
      width={38}
      tickFormatter={(v: number) => `${compact(v)}${t(unit)}`}
    />,
    <ChartTooltip key="tooltip" content={<ChartTooltipContent indicator="dot" />} />,
    ...(series.length > 1 ? [<ChartLegend key="legend" content={<ChartLegendContent />} />] : []),
  ];
  const margin = { top: 8, right: 8, left: 0, bottom: 0 };
  const stackId = stacked ? "stack" : undefined;

  return (
    <ChartContainer config={config} className={cn("aspect-auto h-64 w-full", className)}>
      {variant === "bar" ? (
        <BarChart data={data} margin={margin}>
          {axes}
          {series.map((s, i) => (
            <Bar
              isAnimationActive={false}
              key={s.key}
              dataKey={s.key}
              fill={`var(--color-${s.key})`}
              radius={stacked && i < series.length - 1 ? 0 : [4, 4, 0, 0]}
              {...(stackId ? { stackId } : {})}
            />
          ))}
        </BarChart>
      ) : variant === "line" ? (
        <LineChart data={data} margin={margin}>
          {axes}
          {series.map((s) => (
            <Line
              isAnimationActive={false}
              key={s.key}
              type="monotone"
              dataKey={s.key}
              stroke={`var(--color-${s.key})`}
              strokeWidth={2.25}
              dot={false}
            />
          ))}
        </LineChart>
      ) : (
        <AreaChart data={data} margin={margin}>
          {axes}
          {series.map((s) => (
            <Area
              isAnimationActive={false}
              key={s.key}
              type="monotone"
              dataKey={s.key}
              stroke={`var(--color-${s.key})`}
              fill={`var(--color-${s.key})`}
              fillOpacity={stacked ? 0.55 : 0.18}
              strokeWidth={2}
              {...(stackId ? { stackId } : {})}
            />
          ))}
        </AreaChart>
      )}
    </ChartContainer>
  );
}

type Slice = { name: string; value: number };

/** Share-of-total chart with a readable legend beside it. */
export function DonutChart({ data, totalLabel }: { data: Slice[]; totalLabel: string }) {
  useLang();
  const total = data.reduce((a, b) => a + b.value, 0);
  const config: ChartConfig = Object.fromEntries(
    data.map((d, i) => [`slice${i}`, { label: t(d.name), color: color(i) }]),
  );
  const rows = data.map((d, i) => ({ ...d, key: `slice${i}`, fill: color(i) }));

  return (
    <div className="grid items-center gap-6 sm:grid-cols-[minmax(0,200px)_minmax(0,1fr)]">
      <div className="relative mx-auto w-full max-w-[200px]">
        <ChartContainer config={config} className="aspect-square w-full">
          <PieChart>
            <ChartTooltip content={<ChartTooltipContent hideLabel nameKey="name" />} />
            <Pie
              isAnimationActive={false}
              data={rows}
              dataKey="value"
              nameKey="name"
              innerRadius="62%"
              outerRadius="96%"
              strokeWidth={2}
            >
              {rows.map((row) => (
                <Cell key={row.key} fill={row.fill} />
              ))}
            </Pie>
          </PieChart>
        </ChartContainer>
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
          <span className="font-display text-2xl font-semibold">{formatNumber(total)}</span>
          <span className="text-[11px] text-muted-foreground">{t(totalLabel)}</span>
        </div>
      </div>
      <ul className="space-y-2.5 text-sm">
        {rows.map((row) => (
          <li
            key={row.key}
            className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-2.5"
          >
            <span className="size-2.5 rounded-full" style={{ backgroundColor: row.fill }} />
            <span className="truncate">{t(row.name)}</span>
            <span className="tabular-nums text-muted-foreground">
              {total === 0 ? 0 : Math.round((row.value / total) * 100)}%
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

type RankItem = { name: string; value: number; detail?: string };

/** Ranked list with proportional bars — for "most popular" style breakdowns. */
export function RankList({
  items,
  unit,
  tone = "amber",
  numbered = false,
}: {
  items: RankItem[];
  unit?: string;
  tone?: "amber" | "palm" | "terracotta";
  numbered?: boolean;
}) {
  useLang();
  const max = Math.max(...items.map((i) => i.value), 1);
  const bar = tone === "palm" ? "bg-palm" : tone === "terracotta" ? "bg-terracotta" : "bg-amber";
  return (
    <ol className="space-y-4">
      {items.map((item, index) => (
        <li key={item.name}>
          <div className="grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-3 text-sm">
            <span className="min-w-0">
              <span className="block truncate font-medium">
                {numbered ? <span className="me-2 text-muted-foreground">{index + 1}.</span> : null}
                {t(item.name)}
              </span>
              {item.detail ? (
                <span className="block truncate text-xs text-muted-foreground">
                  {t(item.detail)}
                </span>
              ) : null}
            </span>
            <span className="tabular-nums text-muted-foreground">
              {formatNumber(item.value)}
              {unit ? ` ${t(unit)}` : ""}
            </span>
          </div>
          <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-muted">
            <div
              className={cn("h-full rounded-full", bar)}
              style={{ width: `${(item.value / max) * 100}%` }}
            />
          </div>
        </li>
      ))}
    </ol>
  );
}
