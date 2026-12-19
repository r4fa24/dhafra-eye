import { cn } from "@/lib/utils";
import { t, useLang } from "@/components/dhafra/i18n";

export type MapPoint = { id: string; name: string; lon: number; lat: number; value: number };

const W = 700;
const H = 480;
const project = (lon: number, lat: number): [number, number] => [
  ((lon - 51.4) / 3.6) * W,
  ((24.95 - lat) / 2.65) * H,
];
const path = (points: [number, number][]) =>
  points
    .map(([lon, lat], i) => {
      const [x, y] = project(lon, lat);
      return `${i === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)}`;
    })
    .join(" ");

// Simplified Al Dhafra coastline, west to east.
const COAST: [number, number][] = [
  [51.4, 24.28],
  [51.62, 24.2],
  [51.95, 24.08],
  [52.28, 24.14],
  [52.58, 24.2],
  [52.74, 24.1],
  [53.08, 24.13],
  [53.44, 24.1],
  [53.8, 24.13],
  [54.1, 24.22],
  [54.4, 24.44],
  [54.7, 24.76],
  [55.0, 24.95],
];
const LAND = `${path(COAST)} L${W} ${H} L0 ${H} Z`;

// Where each label sits relative to its pin, so neighbours don't collide.
const LABEL: Record<string, { dx: number; dy: number; anchor: "start" | "end" | "middle" }> = {
  delma: { dx: -12, dy: -10, anchor: "end" },
  "sir-bani-yas": { dx: 14, dy: -8, anchor: "start" },
  mirfa: { dx: 12, dy: -12, anchor: "start" },
  ghayathi: { dx: -14, dy: 5, anchor: "end" },
  "madinat-zayed": { dx: 14, dy: 5, anchor: "start" },
  liwa: { dx: 16, dy: 5, anchor: "start" },
  "empty-quarter": { dx: 16, dy: 5, anchor: "start" },
};

type Props = {
  points: MapPoint[];
  selectedId?: string | undefined;
  onSelect?: (id: string) => void;
  className?: string;
};

/** Stylised map of the Al Dhafra region. Pin size reflects visitor engagement. */
export function RegionMap({ points, selectedId, onSelect, className }: Props) {
  useLang();
  const max = Math.max(...points.map((p) => p.value), 1);

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={t("Map of the Al Dhafra region showing the seven featured destinations")}
      className={cn("h-auto w-full rounded-lg", className)}
    >
      <rect width={W} height={H} className="fill-sea" />
      <path d={LAND} className="fill-ivory stroke-sand" strokeWidth={1.5} />

      {/* dune contours towards the Empty Quarter */}
      {[300, 335, 372, 410, 446].map((y, i) => (
        <path
          key={y}
          d={`M${20 + i * 14} ${y} C ${180} ${y - 26}, ${300} ${y + 22}, ${440} ${y - 6} S ${620} ${y - 18}, ${W - 20} ${y + 8}`}
          fill="none"
          className="stroke-sand"
          strokeWidth={1}
          opacity={0.55}
        />
      ))}

      {/* the Liwa crescent */}
      <path
        d={path([
          [53.2, 23.05],
          [53.5, 23.17],
          [53.8, 23.2],
          [54.1, 23.12],
          [54.3, 22.98],
        ])}
        fill="none"
        className="stroke-palm"
        strokeWidth={5}
        strokeLinecap="round"
        opacity={0.28}
      />

      {/* main road: coast → Madinat Zayed → Liwa */}
      <path
        d={path([
          [53.44, 24.09],
          [53.62, 23.9],
          [53.7, 23.68],
          [53.74, 23.4],
          [53.77, 23.13],
        ])}
        fill="none"
        className="stroke-amber"
        strokeWidth={1.25}
        strokeDasharray="5 5"
        opacity={0.7}
      />

      {/* islands */}
      {points
        .filter((p) => p.id === "delma" || p.id === "sir-bani-yas")
        .map((p) => {
          const [x, y] = project(p.lon, p.lat);
          return (
            <ellipse
              key={p.id}
              cx={x}
              cy={y}
              rx={p.id === "delma" ? 13 : 17}
              ry={p.id === "delma" ? 10 : 13}
              className="fill-ivory stroke-sand"
              strokeWidth={1.5}
            />
          );
        })}

      <text x={250} y={44} className="fill-palm" fontSize={11} letterSpacing={4} opacity={0.7}>
        {t("ARABIAN GULF")}
      </text>
      <text x={150} y={452} className="fill-amber" fontSize={11} letterSpacing={4} opacity={0.8}>
        {t("RUB' AL KHALI")}
      </text>

      {points.map((p) => {
        const [x, y] = project(p.lon, p.lat);
        const r = 6 + (p.value / max) * 13;
        const label = LABEL[p.id] ?? { dx: 14, dy: 5, anchor: "start" as const };
        const selected = selectedId === p.id;
        const interactive = Boolean(onSelect);
        return (
          <g
            key={p.id}
            role={interactive ? "button" : undefined}
            tabIndex={interactive ? 0 : undefined}
            aria-label={interactive ? t("Select {name}", { name: t(p.name) }) : undefined}
            aria-pressed={interactive ? selected : undefined}
            onClick={() => onSelect?.(p.id)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onSelect?.(p.id);
              }
            }}
            className={cn("outline-hidden", interactive && "cursor-pointer")}
          >
            <circle
              cx={x}
              cy={y}
              r={r + 6}
              className={selected ? "fill-palm" : "fill-terracotta"}
              opacity={0.16}
            />
            <circle
              cx={x}
              cy={y}
              r={r}
              className={cn(selected ? "fill-palm" : "fill-terracotta", "stroke-ivory")}
              strokeWidth={2}
              opacity={selected ? 1 : 0.85}
            />
            <text
              x={
                x +
                label.dx +
                (label.anchor === "start" ? r - 6 : label.anchor === "end" ? -(r - 6) : 0)
              }
              y={y + label.dy}
              textAnchor={label.anchor}
              className="fill-charcoal"
              fontSize={13}
              fontWeight={selected ? 700 : 600}
            >
              {t(p.name)}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
