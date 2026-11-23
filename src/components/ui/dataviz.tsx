"use client";

import { useId, useMemo, useState, type ReactNode } from "react";

import { UiIcon } from "./UiIcon";
import type { UiTone } from "./selection";
import { cx, named } from "./utils";

/* ============================================================
   CHART (barras, líneas, área, dona y pastel) — SVG puro
============================================================ */

export interface UiChartDatum {
  label: string;
  value: number;
  tone?: UiTone;
}

export interface UiChartSeries {
  name: string;
  data: number[];
  tone?: UiTone;
}

export interface UiChartProps {
  type?: "bar" | "line" | "area" | "donut" | "pie";
  /** Una sola serie: [{ label, value }]. */
  data?: UiChartDatum[];
  /** Varias series (barras / líneas / área): usa junto con `labels`. */
  series?: UiChartSeries[];
  labels?: string[];
  height?: number;
  showGrid?: boolean;
  showLegend?: boolean;
  /** Líneas suaves (por defecto sí). */
  curved?: boolean;
  /** Texto en el centro de la dona. */
  centerLabel?: ReactNode;
  formatValue?: (n: number) => string;
  className?: string;
}

const SERIES_TONES: UiTone[] = ["primary", "secondary", "accent", "info", "success", "warning"];
const colorOf = (tone: UiTone | undefined, i: number) => `var(--ui-${tone ?? SERIES_TONES[i % SERIES_TONES.length]})`;
const compact = (n: number) => (Math.abs(n) >= 1e6 ? `${+(n / 1e6).toFixed(1)}M` : Math.abs(n) >= 1e3 ? `${+(n / 1e3).toFixed(1)}k` : String(+n.toFixed(2)));

function niceMax(max: number) {
  if (max <= 0) return 1;
  const pow = 10 ** Math.floor(Math.log10(max));
  const n = max / pow;
  const step = n <= 1 ? 1 : n <= 2 ? 2 : n <= 2.5 ? 2.5 : n <= 5 ? 5 : 10;
  return step * pow;
}

/** Curva suave que pasa por todos los puntos. */
function smoothPath(pts: Array<[number, number]>) {
  if (pts.length < 2) return pts.length ? `M${pts[0][0]},${pts[0][1]}` : "";
  let d = `M${pts[0][0]},${pts[0][1]}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[i + 2] ?? p2;
    const c1: [number, number] = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2: [number, number] = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C${c1[0]},${c1[1]} ${c2[0]},${c2[1]} ${p2[0]},${p2[1]}`;
  }
  return d;
}

function arcPath(cx0: number, cy0: number, r: number, inner: number, a0: number, a1: number) {
  const pt = (rad: number, ang: number) => [cx0 + rad * Math.cos(ang), cy0 + rad * Math.sin(ang)];
  const large = a1 - a0 > Math.PI ? 1 : 0;
  const [x0, y0] = pt(r, a0);
  const [x1, y1] = pt(r, a1);
  if (inner <= 0) return `M${cx0},${cy0} L${x0},${y0} A${r},${r} 0 ${large} 1 ${x1},${y1} Z`;
  const [x2, y2] = pt(inner, a1);
  const [x3, y3] = pt(inner, a0);
  return `M${x0},${y0} A${r},${r} 0 ${large} 1 ${x1},${y1} L${x2},${y2} A${inner},${inner} 0 ${large} 0 ${x3},${y3} Z`;
}

export const UiChart = named(function UiChart({
  type = "bar",
  data,
  series: seriesProp,
  labels: labelsProp,
  height = 260,
  showGrid = true,
  showLegend,
  curved = true,
  centerLabel,
  formatValue = compact,
  className,
}: UiChartProps) {
  const uid = useId().replace(/:/g, "");
  const [hover, setHover] = useState<number | null>(null);
  const isRound = type === "donut" || type === "pie";

  const { labels, series } = useMemo(() => {
    if (seriesProp && labelsProp) return { labels: labelsProp, series: seriesProp };
    const d = data ?? [];
    return { labels: d.map((x) => x.label), series: [{ name: "Valor", data: d.map((x) => x.value), tone: undefined }] as UiChartSeries[] };
  }, [data, seriesProp, labelsProp]);

  const W = 640;
  const H = height;
  const legendOn = showLegend ?? (isRound || series.length > 1);

  /* ---------- dona / pastel ---------- */
  if (isRound) {
    const values = series[0].data;
    const total = values.reduce((a, b) => a + Math.max(0, b), 0) || 1;
    const size = 220;
    const r = size / 2 - 6;
    const inner = type === "donut" ? r * 0.62 : 0;
    let angle = -Math.PI / 2;
    const slices = values.map((v, i) => {
      const a0 = angle;
      const a1 = angle + (Math.max(0, v) / total) * Math.PI * 2;
      angle = a1;
      const tone = data?.[i]?.tone;
      return { a0, a1: Math.min(a1, a0 + Math.PI * 2 - 0.0001), v, label: labels[i], color: colorOf(tone, i), pct: (Math.max(0, v) / total) * 100 };
    });
    return (
      <div className={cx("ui-chart ui-chart--round", className)}>
        <div className="ui-chart__donut" style={{ width: size, height: size }}>
          <svg viewBox={`0 0 ${size} ${size}`} role="img" aria-label={`${type === "donut" ? "Donut" : "Pie"} chart: ${labels.map((l, i) => `${l} ${values[i]}`).join(", ")}`}>
            {slices.map((s, i) => (
              <path
                key={i}
                d={arcPath(size / 2, size / 2, r, inner, s.a0, s.a1)}
                fill={s.color}
                stroke="var(--ui-surface)"
                strokeWidth={2.5}
                className={cx("ui-chart__slice", hover === i && "is-hover")}
                style={{ transformOrigin: `${size / 2}px ${size / 2}px` }}
                onMouseEnter={() => setHover(i)}
                onMouseLeave={() => setHover(null)}
              />
            ))}
          </svg>
          {type === "donut" && (
            <div className="ui-chart__center">
              <strong>{hover != null ? formatValue(slices[hover].v) : formatValue(total)}</strong>
              <span>{hover != null ? slices[hover].label : (centerLabel ?? "Total")}</span>
            </div>
          )}
        </div>
        {legendOn && (
          <ul className="ui-chart__legend is-column">
            {slices.map((s, i) => (
              <li key={i} className={cx(hover === i && "is-hover")} onMouseEnter={() => setHover(i)} onMouseLeave={() => setHover(null)}>
                <i style={{ background: s.color }} />
                <span>{s.label}</span>
                <b>{s.pct.toFixed(0)}%</b>
              </li>
            ))}
          </ul>
        )}
      </div>
    );
  }

  /* ---------- barras / líneas / área ---------- */
  const m = { l: 44, r: 14, t: 14, b: 30 };
  const pw = W - m.l - m.r;
  const ph = H - m.t - m.b;
  const rawMax = Math.max(0, ...series.flatMap((s) => s.data));
  const max = niceMax(rawMax);
  const ticks = [0, 1, 2, 3, 4].map((i) => (max / 4) * i);
  const y = (v: number) => m.t + ph - (v / max) * ph;
  const n = labels.length;
  const band = pw / Math.max(1, n);
  const xCenter = (i: number) => m.l + band * i + band / 2;
  const xLine = (i: number) => (type === "bar" ? xCenter(i) : n === 1 ? m.l + pw / 2 : m.l + (pw * i) / (n - 1));

  const gap = 0.28;
  const groupW = band * (1 - gap);
  const barW = Math.min(46, groupW / series.length);

  return (
    <div className={cx("ui-chart", className)}>
      <div className="ui-chart__plot">
        <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`${type === "bar" ? "Bar" : type === "line" ? "Line" : "Area"} chart: ${series.map((s) => s.name).join(", ")}`} onMouseLeave={() => setHover(null)}>
          <defs>
            {series.map((s, si) => (
              <linearGradient key={si} id={`${uid}-g${si}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={colorOf(s.tone, si)} stopOpacity={0.38} />
                <stop offset="100%" stopColor={colorOf(s.tone, si)} stopOpacity={0.02} />
              </linearGradient>
            ))}
          </defs>

          {showGrid &&
            ticks.map((t, i) => (
              <g key={i}>
                <line x1={m.l} x2={W - m.r} y1={y(t)} y2={y(t)} className={cx("ui-chart__grid", i === 0 && "is-base")} />
                <text x={m.l - 8} y={y(t) + 4} textAnchor="end" className="ui-chart__tick">{formatValue(t)}</text>
              </g>
            ))}

          {hover != null && (
            <rect x={type === "bar" ? m.l + band * hover : xLine(hover) - band / 2} y={m.t} width={band} height={ph} rx={8} className="ui-chart__hover" />
          )}

          {type === "bar" &&
            series.map((s, si) =>
              s.data.map((v, i) => {
                const x = xCenter(i) - (barW * series.length) / 2 + barW * si;
                const h = Math.max(0, (v / max) * ph);
                return (
                  <rect key={`${si}-${i}`} x={x + 2} y={y(v)} width={Math.max(2, barW - 4)} height={h} rx={5} fill={colorOf(s.tone, si)} className="ui-chart__bar" style={{ opacity: hover == null || hover === i ? 1 : 0.45 }} />
                );
              }),
            )}

          {type !== "bar" &&
            series.map((s, si) => {
              const pts = s.data.map((v, i) => [xLine(i), y(v)] as [number, number]);
              const line = curved ? smoothPath(pts) : pts.map((p, i) => `${i ? "L" : "M"}${p[0]},${p[1]}`).join(" ");
              const color = colorOf(s.tone, si);
              return (
                <g key={si}>
                  {type === "area" && pts.length > 1 && <path d={`${line} L${pts[pts.length - 1][0]},${y(0)} L${pts[0][0]},${y(0)} Z`} fill={`url(#${uid}-g${si})`} />}
                  <path d={line} fill="none" stroke={color} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" className="ui-chart__line" />
                  {pts.map((p, i) => (
                    <circle key={i} cx={p[0]} cy={p[1]} r={hover === i ? 6 : 3.5} fill="var(--ui-surface)" stroke={color} strokeWidth={2.5} className="ui-chart__dot" />
                  ))}
                </g>
              );
            })}

          {labels.map((l, i) => (
            <text key={i} x={type === "bar" ? xCenter(i) : xLine(i)} y={H - 8} textAnchor="middle" className="ui-chart__tick">{l}</text>
          ))}

          {/* zonas sensibles al mouse */}
          {labels.map((_, i) => (
            <rect key={i} x={m.l + band * i} y={m.t} width={band} height={ph} fill="transparent" onMouseEnter={() => setHover(i)} onMouseMove={() => setHover(i)} />
          ))}
        </svg>

        {hover != null && (
          <div className="ui-chart__tip" style={{ left: `${Math.min(86, Math.max(14, ((type === "bar" ? xCenter(hover) : xLine(hover)) / W) * 100))}%` }}>
            <strong>{labels[hover]}</strong>
            {series.map((s, si) => (
              <span key={si}>
                <i style={{ background: colorOf(s.tone, si) }} />
                {series.length > 1 && `${s.name}: `}
                <b>{formatValue(s.data[hover])}</b>
              </span>
            ))}
          </div>
        )}
      </div>

      {legendOn && (
        <ul className="ui-chart__legend">
          {series.map((s, si) => (
            <li key={si}>
              <i style={{ background: colorOf(s.tone, si) }} />
              <span>{s.name}</span>
            </li>
          ))}
        </ul>
      )}

      {/* tabla oculta para lectores de pantalla */}
      <table className="ui-sr-only">
        <thead>
          <tr><th />{series.map((s) => <th key={s.name}>{s.name}</th>)}</tr>
        </thead>
        <tbody>
          {labels.map((l, i) => (
            <tr key={l}><th>{l}</th>{series.map((s) => <td key={s.name}>{s.data[i]}</td>)}</tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}, "UiChart");

/* ============================================================
   STAT / KPI
============================================================ */

export interface UiStatProps {
  label: ReactNode;
  value: ReactNode;
  /** Cambio en porcentaje (12.5) o texto ("+12%"). El signo decide si sube o baja. */
  delta?: number | string;
  deltaLabel?: ReactNode;
  /** Si bajar es bueno (por ejemplo "errores"), pon false: el rojo y el verde se invierten. */
  positiveIsGood?: boolean;
  icon?: ReactNode;
  tone?: UiTone;
  /** Mini gráfico de tendencia. */
  trend?: number[];
  /** Con recuadro (por defecto) o sin él. */
  bordered?: boolean;
  className?: string;
}

export const UiStat = named(function UiStat({ label, value, delta, deltaLabel, positiveIsGood = true, icon, tone = "primary", trend, bordered = true, className }: UiStatProps) {
  const uid = useId().replace(/:/g, "");
  const num = typeof delta === "number" ? delta : typeof delta === "string" ? parseFloat(delta.replace(",", ".")) : NaN;
  const dir = Number.isNaN(num) || num === 0 ? "flat" : num > 0 ? "up" : "down";
  const good = dir === "flat" ? null : (dir === "up") === positiveIsGood;
  const deltaText = typeof delta === "number" ? `${delta > 0 ? "+" : ""}${delta}%` : delta;

  let spark: ReactNode = null;
  if (trend && trend.length > 1) {
    const w = 110;
    const h = 38;
    const min = Math.min(...trend);
    const max = Math.max(...trend);
    const pts = trend.map((v, i) => [(i / (trend.length - 1)) * w, h - 4 - ((v - min) / (max - min || 1)) * (h - 8)] as [number, number]);
    const d = smoothPath(pts);
    spark = (
      <svg className="ui-stat__spark" viewBox={`0 0 ${w} ${h}`} aria-hidden="true">
        <defs>
          <linearGradient id={`${uid}-s`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={`var(--ui-${tone})`} stopOpacity={0.3} />
            <stop offset="100%" stopColor={`var(--ui-${tone})`} stopOpacity={0} />
          </linearGradient>
        </defs>
        <path d={`${d} L${w},${h} L0,${h} Z`} fill={`url(#${uid}-s)`} />
        <path d={d} fill="none" stroke={`var(--ui-${tone})`} strokeWidth={2.5} strokeLinecap="round" />
      </svg>
    );
  }

  return (
    <div className={cx("ui-stat", bordered && "is-bordered", className)}>
      <div className="ui-stat__top">
        <span className="ui-stat__label">{label}</span>
        {icon && <span className={cx("ui-stat__icon", `ui-tone--${tone}`)}>{icon}</span>}
      </div>
      <div className="ui-stat__value">{value}</div>
      <div className="ui-stat__foot">
        {delta !== undefined && (
          <span className={cx("ui-stat__delta", good === true && "is-good", good === false && "is-bad")}>
            {dir !== "flat" && <UiIcon name={dir === "up" ? "arrow-up" : "arrow-down"} size={13} strokeWidth={2.6} />}
            {deltaText}
          </span>
        )}
        {deltaLabel && <span className="ui-stat__hint">{deltaLabel}</span>}
        {spark}
      </div>
    </div>
  );
}, "UiStat");

/* ============================================================
   TIMELINE
============================================================ */

export interface UiTimelineItem {
  id?: string;
  title: ReactNode;
  /** Fecha u hora, por ejemplo "10:30" o "Hace 2 días". */
  time?: ReactNode;
  description?: ReactNode;
  icon?: ReactNode;
  tone?: UiTone;
  /** Contenido extra (una tarjeta, una imagen…). */
  content?: ReactNode;
}

export interface UiTimelineProps {
  items: UiTimelineItem[];
  /** Hora/fecha a la izquierda (por defecto) o debajo del título. */
  timePosition?: "side" | "inline";
  className?: string;
}

export const UiTimeline = named(function UiTimeline({ items, timePosition = "side", className }: UiTimelineProps) {
  return (
    <ol className={cx("ui-timeline", timePosition === "side" && "has-side", className)}>
      {items.map((it, i) => (
        <li key={it.id ?? i} className={cx("ui-timeline__item", `ui-tone--${it.tone ?? "primary"}`)}>
          {timePosition === "side" && <span className="ui-timeline__side">{it.time}</span>}
          <span className="ui-timeline__rail" aria-hidden="true">
            <span className="ui-timeline__dot">{it.icon}</span>
            {i < items.length - 1 && <span className="ui-timeline__line" />}
          </span>
          <div className="ui-timeline__body">
            <div className="ui-timeline__title">{it.title}</div>
            {timePosition === "inline" && it.time && <div className="ui-timeline__time">{it.time}</div>}
            {it.description && <div className="ui-timeline__desc">{it.description}</div>}
            {it.content && <div className="ui-timeline__content">{it.content}</div>}
          </div>
        </li>
      ))}
    </ol>
  );
}, "UiTimeline");

/* ============================================================
   DESCRIPTIONS / DEFINITION LIST
============================================================ */

export interface UiDescriptionItem {
  label: ReactNode;
  value: ReactNode;
  /** Cuántas columnas ocupa. */
  span?: number;
}

export interface UiDescriptionsProps {
  items: UiDescriptionItem[];
  title?: ReactNode;
  columns?: 1 | 2 | 3;
  bordered?: boolean;
  /** vertical: la etiqueta va encima del valor. */
  layout?: "horizontal" | "vertical";
  className?: string;
}

export const UiDescriptions = named(function UiDescriptions({ items, title, columns = 2, bordered, layout = "horizontal", className }: UiDescriptionsProps) {
  return (
    <section className={cx("ui-desc", bordered && "is-bordered", `is-${layout}`, className)}>
      {title && <h3 className="ui-desc__title">{title}</h3>}
      <dl className="ui-desc__list" style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}>
        {items.map((it, i) => (
          <div key={i} className="ui-desc__item" style={{ gridColumn: it.span ? `span ${Math.min(columns, it.span)}` : undefined }}>
            <dt>{it.label}</dt>
            <dd>{it.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}, "UiDescriptions");

/** Otro nombre para UiDescriptions. */
export const UiDefinitionList = UiDescriptions;
