import { niceScale, formatValue } from "./chartUtils";

export interface LineSeries {
  name: string;
  color: string;
  values: number[];
}

interface LineChartProps {
  categories: string[];
  series: LineSeries[];
  valueSuffix?: string;
  referenceLine?: { value: number; label: string };
  height?: number;
}

const MARGIN = { top: 16, right: 16, bottom: 32, left: 44 };

export default function LineChart({
  categories,
  series,
  valueSuffix = "",
  referenceLine,
  height = 320,
}: LineChartProps) {
  const width = 640;
  const plotW = width - MARGIN.left - MARGIN.right;
  const plotH = height - MARGIN.top - MARGIN.bottom;

  const maxValue = Math.max(...series.flatMap((s) => s.values), referenceLine?.value ?? 0);
  const { niceMax, ticks } = niceScale(maxValue);
  const y = (v: number) => plotH - (v / niceMax) * plotH;
  const x = (i: number) =>
    categories.length > 1 ? (i / (categories.length - 1)) * plotW : plotW / 2;

  const titleId = `linechart-${categories.join("-")}`.replace(/[^a-z0-9-]/gi, "");

  return (
    <figure className="rpt-chart" role="img" aria-labelledby={titleId}>
      <span id={titleId} className="sr-only">
        Line chart of {series.map((s) => s.name).join(", ")} by {categories.join(", ")}
      </span>
      {series.length > 1 && (
        <div className="rpt-chart__legend">
          {series.map((s) => (
            <span className="rpt-chart__legend-item" key={s.name}>
              <span className="rpt-chart__legend-swatch rpt-chart__legend-swatch--line" style={{ background: s.color }} />
              {s.name}
            </span>
          ))}
        </div>
      )}
      <svg viewBox={`0 0 ${width} ${height}`} className="rpt-chart__svg">
        <g transform={`translate(${MARGIN.left},${MARGIN.top})`}>
          {ticks.map((t) => (
            <g key={t}>
              <line x1={0} x2={plotW} y1={y(t)} y2={y(t)} className="rpt-chart__gridline" />
              <text x={-8} y={y(t)} className="rpt-chart__axis-label" textAnchor="end" dominantBaseline="middle">
                {formatValue(t)}
                {valueSuffix}
              </text>
            </g>
          ))}

          {referenceLine && (
            <g>
              <line
                x1={0}
                x2={plotW}
                y1={y(referenceLine.value)}
                y2={y(referenceLine.value)}
                className="rpt-chart__reference-line"
              />
              <text x={plotW} y={y(referenceLine.value) - 6} className="rpt-chart__reference-label" textAnchor="end">
                {referenceLine.label}
              </text>
            </g>
          )}

          {series.map((s) => {
            const path = s.values.map((v, i) => `${i === 0 ? "M" : "L"}${x(i)},${y(v)}`).join(" ");
            return (
              <g key={s.name}>
                <path d={path} fill="none" stroke={s.color} strokeWidth={2} strokeLinejoin="round" strokeLinecap="round" />
                {s.values.map((v, i) => (
                  <circle key={i} cx={x(i)} cy={y(v)} r={4} fill={s.color} stroke="var(--brand-paper)" strokeWidth={2}>
                    <title>
                      {categories[i]} — {s.name}: {formatValue(v)}
                      {valueSuffix}
                    </title>
                  </circle>
                ))}
              </g>
            );
          })}

          {categories.map((cat, ci) => (
            <text
              key={cat}
              x={x(ci)}
              y={plotH + 20}
              className="rpt-chart__axis-label"
              textAnchor="middle"
            >
              {cat}
            </text>
          ))}

          <line x1={0} x2={plotW} y1={plotH} y2={plotH} className="rpt-chart__axis-line" />
        </g>
      </svg>
    </figure>
  );
}
