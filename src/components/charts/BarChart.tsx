import { niceScale, formatValue } from "./chartUtils";

export interface BarSeries {
  name: string;
  color: string;
  values: number[];
}

interface BarChartProps {
  categories: string[];
  series: BarSeries[];
  valueSuffix?: string;
  referenceLine?: { value: number; label: string };
  height?: number;
}

const MARGIN = { top: 16, right: 16, bottom: 32, left: 44 };

export default function BarChart({
  categories,
  series,
  valueSuffix = "",
  referenceLine,
  height = 320,
}: BarChartProps) {
  const width = 640;
  const plotW = width - MARGIN.left - MARGIN.right;
  const plotH = height - MARGIN.top - MARGIN.bottom;

  const maxValue = Math.max(
    ...series.flatMap((s) => s.values),
    referenceLine?.value ?? 0,
  );
  const { niceMax, ticks } = niceScale(maxValue);
  const y = (v: number) => plotH - (v / niceMax) * plotH;

  const groupWidth = plotW / categories.length;
  const barGap = 3;
  const barWidth = Math.min(24, (groupWidth - barGap * (series.length + 1)) / series.length);
  const groupInnerWidth = barWidth * series.length + barGap * (series.length - 1);

  const titleId = `barchart-${categories.join("-")}`.replace(/[^a-z0-9-]/gi, "");

  return (
    <figure className="rpt-chart" role="img" aria-labelledby={titleId}>
      <span id={titleId} className="sr-only">
        Bar chart of {series.map((s) => s.name).join(", ")} by {categories.join(", ")}
      </span>
      {series.length > 1 && (
        <div className="rpt-chart__legend">
          {series.map((s) => (
            <span className="rpt-chart__legend-item" key={s.name}>
              <span className="rpt-chart__legend-swatch" style={{ background: s.color }} />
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

          {categories.map((cat, ci) => {
            const groupX = ci * groupWidth + (groupWidth - groupInnerWidth) / 2;
            return (
              <g key={cat}>
                {series.map((s, si) => {
                  const v = s.values[ci];
                  const barH = plotH - y(v);
                  const barX = groupX + si * (barWidth + barGap);
                  return (
                    <rect
                      key={s.name}
                      x={barX}
                      y={y(v)}
                      width={barWidth}
                      height={Math.max(barH, 0)}
                      rx={3}
                      fill={s.color}
                    >
                      <title>
                        {cat} — {s.name}: {formatValue(v)}
                        {valueSuffix}
                      </title>
                    </rect>
                  );
                })}
                <text
                  x={ci * groupWidth + groupWidth / 2}
                  y={plotH + 20}
                  className="rpt-chart__axis-label"
                  textAnchor="middle"
                >
                  {cat}
                </text>
              </g>
            );
          })}

          <line x1={0} x2={plotW} y1={plotH} y2={plotH} className="rpt-chart__axis-line" />
        </g>
      </svg>
    </figure>
  );
}
