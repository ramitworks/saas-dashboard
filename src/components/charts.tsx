/**
 * Lightweight, dependency-free SVG charts. Pure presentational components
 * (server-safe) — they just turn numbers into paths.
 */

function buildPaths(data: number[], w: number, h: number, pad = 6) {
  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min || 1;
  const stepX = (w - pad * 2) / (data.length - 1);
  const pts = data.map((v, i) => {
    const x = pad + i * stepX;
    const y = pad + (h - pad * 2) * (1 - (v - min) / range);
    return [x, y] as const;
  });
  const line = pts
    .map(([x, y], i) => `${i === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`)
    .join(" ");
  const area = `${line} L ${pts[pts.length - 1][0].toFixed(1)} ${h} L ${pts[0][0].toFixed(1)} ${h} Z`;
  return { line, area, pts };
}

/** Big area chart for the revenue panel. */
export function AreaChart({
  data,
  labels,
  height = 240,
}: {
  data: number[];
  labels?: string[];
  height?: number;
}) {
  const w = 720;
  const h = height;
  const { line, area, pts } = buildPaths(data, w, h - 24);
  const id = "areaGrad";

  return (
    <div className="w-full">
      <svg viewBox={`0 0 ${w} ${h}`} className="w-full" preserveAspectRatio="none">
        <defs>
          <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#7c6cff" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#7c6cff" stopOpacity="0" />
          </linearGradient>
        </defs>
        {/* gridlines */}
        {[0.25, 0.5, 0.75].map((g) => (
          <line
            key={g}
            x1="0"
            x2={w}
            y1={(h - 24) * g}
            y2={(h - 24) * g}
            stroke="rgba(255,255,255,0.05)"
          />
        ))}
        <path d={area} fill={`url(#${id})`} />
        <path d={line} fill="none" stroke="#a99dff" strokeWidth="2.5" />
        {pts.map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="3" fill="#c084fc" />
        ))}
      </svg>
      {labels && (
        <div className="mt-2 flex justify-between px-1 text-[0.65rem] text-muted">
          {labels.map((l) => (
            <span key={l}>{l}</span>
          ))}
        </div>
      )}
    </div>
  );
}

/** Horizontal-friendly vertical bar chart for channels. */
export function BarChart({
  data,
}: {
  data: { label: string; value: number }[];
}) {
  const max = Math.max(...data.map((d) => d.value));
  return (
    <div className="flex flex-col gap-3">
      {data.map((d) => (
        <div key={d.label} className="flex items-center gap-3 text-sm">
          <span className="w-16 shrink-0 text-muted">{d.label}</span>
          <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-white/5">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#7c6cff] to-[#c084fc]"
              style={{ width: `${(d.value / max) * 100}%` }}
            />
          </div>
          <span className="w-12 shrink-0 text-right text-xs tabular-nums text-foreground/80">
            {d.value.toLocaleString()}
          </span>
        </div>
      ))}
    </div>
  );
}

/** Tiny sparkline for KPI cards. */
export function Sparkline({
  data,
  positive = true,
}: {
  data: number[];
  positive?: boolean;
}) {
  const w = 120;
  const h = 36;
  const { line } = buildPaths(data, w, h, 3);
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="h-9 w-full" preserveAspectRatio="none">
      <path
        d={line}
        fill="none"
        stroke={positive ? "#34d399" : "#fb7185"}
        strokeWidth="2"
      />
    </svg>
  );
}
