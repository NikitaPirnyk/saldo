import { C } from '../lib/colors.js';

export function DonutChart({ segments, size = 160, thickness = 0.235, gapDeg = 1.6, label }) {
  const total = segments.reduce((s, x) => s + (x.amount || 0), 0);
  const cx = 100, cy = 100, rO = 96, rI = rO * (1 - thickness);
  let angle = -90;
  const parts = [];
  if (total <= 0) {
    return (
      <svg width={size} height={size} viewBox="0 0 200 200" role="img" aria-label={label || 'Круговая диаграмма'}>
        <circle cx="100" cy="100" r={rO - 12} fill="none" stroke="#E8EEF7" strokeWidth="28" />
      </svg>
    );
  }
  segments.forEach((s, i) => {
    if (!s.amount) return;
    const sweep = (s.amount / total) * 360;
    const a1 = (angle + gapDeg / 2) * Math.PI / 180;
    const a2 = (angle + sweep - gapDeg / 2) * Math.PI / 180;
    const large = sweep > 180 ? 1 : 0;
    const p = (r, a) => `${(cx + r * Math.cos(a)).toFixed(2)} ${(cy + r * Math.sin(a)).toFixed(2)}`;
    parts.push(
      <path key={s.id || i} className="donut-segment" style={{ '--i': parts.length }} d={`M ${p(rO, a1)} A ${rO} ${rO} 0 ${large} 1 ${p(rO, a2)} L ${p(rI, a2)} A ${rI} ${rI} 0 ${large} 0 ${p(rI, a1)} Z`} fill={s.color} />
    );
    angle += sweep;
  });
  return (
    <svg width={size} height={size} viewBox="0 0 200 200" role="img" aria-label={label || 'Круговая диаграмма'}>
      <g>{parts}</g>
    </svg>
  );
}

export function StackedBar({ parts, height = 8, label, className = '' }) {
  const total = parts.reduce((s, p) => s + p.value, 0);
  return (
    <div className={'stacked-bar ' + className} role="img" aria-label={label} style={{ height }}>
      {total > 0 && parts.filter(p => p.value > 0).map((p, i) => (
        <span key={p.name || i} className="bar-segment" style={{ width: `${(p.value / total) * 100}%`, background: p.color, '--i': i }} title={p.name || ''} />
      ))}
    </div>
  );
}

function smoothPath(points) {
  if (!points.length) return '';
  let d = `M ${points[0][0].toFixed(2)} ${points[0][1].toFixed(2)}`;
  for (let i = 0; i < points.length - 1; i += 1) {
    const p0 = points[i - 1] || points[i];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[i + 2] || p2;
    const c1x = p1[0] + (p2[0] - p0[0]) / 6;
    const c1y = p1[1] + (p2[1] - p0[1]) / 6;
    const c2x = p2[0] - (p3[0] - p1[0]) / 6;
    const c2y = p2[1] - (p3[1] - p1[1]) / 6;
    d += ` C ${c1x.toFixed(2)} ${c1y.toFixed(2)}, ${c2x.toFixed(2)} ${c2y.toFixed(2)}, ${p2[0].toFixed(2)} ${p2[1].toFixed(2)}`;
  }
  return d;
}

export function LineChart({ width = 608, height = 360, labels, income, expense, yMax = 120, ticks = [0, 30, 60, 90, 120], labelSize = 10.5 }) {
  const left = 34, right = 10, top = 10, bottom = 22;
  const plotW = width - left - right, plotH = height - top - bottom;
  const x = i => left + (i / Math.max(1, labels.length - 1)) * plotW;
  const y = v => top + (1 - v / yMax) * plotH;
  const inkMuted = '#65728A';
  const grid = '#E6ECF5';
  const series = [
    { values: expense, color: C.cyan, width: 2.4 },
    { values: income, color: C.accent, width: 2.8 }
  ];
  return (
    <svg className="line-chart" viewBox={`0 0 ${width} ${height}`} role="img" aria-label="График доходов и расходов за шесть месяцев">
      {ticks.map(t => (
        <g key={t}>
          <line x1={left} x2={width - right} y1={y(t)} y2={y(t)} stroke={grid} strokeWidth="1" />
          <text x={left - 7} y={y(t) + 3.2} textAnchor="end" fontSize={labelSize} fill={inkMuted}>{t}</text>
        </g>
      ))}
      {labels.map((l, i) => <text key={l + i} x={x(i)} y={height - 4} textAnchor="middle" fontSize={labelSize} fill={inkMuted}>{l}</text>)}
      {series.map((s, si) => {
        const pts = s.values.map((v, i) => [x(i), y(v)]);
        return (
          <g key={s.color}>
            <path className="chart-line" pathLength="1" style={{ animationDelay: `${0.15 + si * 0.12}s` }} d={smoothPath(pts)} fill="none" stroke={s.color} strokeWidth={s.width} strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
            {pts.map((pt, i) => <circle key={i} className="chart-dot" style={{ animationDelay: `${0.65 + si * 0.12 + i * 0.025}s` }} cx={pt[0]} cy={pt[1]} r={i === pts.length - 1 ? 4 : 2.8} fill="#FFFFFF" stroke={s.color} strokeWidth={i === pts.length - 1 ? 2.6 : 2} />)}
          </g>
        );
      })}
    </svg>
  );
}
