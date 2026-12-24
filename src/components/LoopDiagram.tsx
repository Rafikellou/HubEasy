/**
 * The HubEasy loop drawn as a loop: five stages on a circle, with a pulse travelling round it.
 * SVG + SMIL, so it animates without JavaScript. Decorative: the list next to it carries the text.
 */

const SIZE = 420;
const C = SIZE / 2;
const R = 158;

export function LoopDiagram({ stages }: { stages: { index: string; title: string; highlight?: boolean }[] }) {
  const placed = stages.map((st, i) => {
    const a = ((-90 + (i * 360) / stages.length) * Math.PI) / 180;
    return { ...st, x: C + R * Math.cos(a), y: C + R * Math.sin(a) };
  });
  const circle = `M ${C} ${C - R} a ${R} ${R} 0 1 1 0 ${2 * R} a ${R} ${R} 0 1 1 0 ${-2 * R}`;

  return (
    <svg viewBox={`0 0 ${SIZE} ${SIZE}`} aria-hidden className="h-auto w-full max-w-[420px]">
      <defs>
        <radialGradient id="loop-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="var(--color-orange)" stopOpacity="0.22" />
          <stop offset="100%" stopColor="var(--color-orange)" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx={C} cy={C} r={R - 30} fill="url(#loop-glow)" />
      <circle cx={C} cy={C} r={R} fill="none" stroke="var(--color-line-strong)" strokeWidth="1.5" strokeDasharray="3 7" />
      <path id="loop-path" d={circle} fill="none" stroke="var(--color-orange)" strokeWidth="2.5" strokeLinecap="round" pathLength="100" strokeDasharray="14 86">
        <animate attributeName="stroke-dashoffset" from="14" to="-86" dur="10s" repeatCount="indefinite" />
      </path>
      <circle r="6" fill="var(--color-orange)">
        <animateMotion dur="10s" repeatCount="indefinite" path={circle} />
      </circle>

      <text x={C} y={C - 6} textAnchor="middle" className="font-display" fontSize="30" fontWeight="700" fill="var(--color-ink)" letterSpacing="-1">
        Toute la boucle
      </text>
      <text x={C} y={C + 20} textAnchor="middle" fontSize="13.5" fill="var(--color-muted)">
        un seul interlocuteur
      </text>

      {placed.map((n) => (
        <g key={n.index}>
          <circle cx={n.x} cy={n.y} r="27" fill={n.highlight ? 'var(--color-agent)' : '#fff'} stroke={n.highlight ? 'none' : 'var(--color-line-strong)'} />
          <text x={n.x} y={n.y + 6} textAnchor="middle" className="font-display" fontSize="17" fontWeight="700" fill={n.highlight ? '#fff' : 'var(--color-ink)'}>
            {n.index}
          </text>
        </g>
      ))}
    </svg>
  );
}
