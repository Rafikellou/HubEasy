/**
 * "Le hub": the CRM in the centre, linked to the client's other tools and to AI agents.
 * Drawn in SVG so it scales with its container. Agents are blue, tools are white pills.
 * Pulses travel along each link (SMIL, no JavaScript): data flowing between the CRM and the tools.
 */

export type HubNode = { label: string; agent?: boolean };

const W = 440;
const H = 380;
const CX = W / 2;
const CY = H / 2;
const RX = 168; // horizontal radius of the ellipse the pills sit on
const RY = 130;

function pillWidth(label: string) {
  // About 8px per character at 14px semibold, plus padding.
  return Math.max(64, label.length * 8 + 30);
}

export function HubDiagram({
  center = 'CRM',
  centerSub,
  nodes,
  label,
}: {
  center?: string;
  centerSub?: string;
  nodes: HubNode[];
  /** Accessible description of the whole diagram. */
  label: string;
}) {
  // Spread the nodes evenly, starting top-left, so six nodes land as in the mockup.
  const start = -150;
  const step = 360 / nodes.length;
  const placed = nodes.map((node, i) => {
    const deg = start + i * step;
    const rad = (deg * Math.PI) / 180;
    const w = pillWidth(node.label);
    const x = Math.min(Math.max(CX + RX * Math.cos(rad), w / 2 + 6), W - w / 2 - 6);
    const y = CY + RY * Math.sin(rad);
    return { ...node, x, y, w };
  });

  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={label} className="h-auto w-full max-w-[440px]">
      <defs>
        <radialGradient id="hub-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="var(--color-orange)" stopOpacity="0.28" />
          <stop offset="100%" stopColor="var(--color-orange)" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx={CX} cy={CY} rx={RX + 10} ry={RY + 10} fill="none" stroke="var(--color-line)" strokeDasharray="2 6" />
      <circle cx={CX} cy={CY} r="150" fill="url(#hub-glow)" />
      {placed.map((n, i) => {
        const color = n.agent ? 'var(--color-agent)' : 'var(--color-line-strong)';
        // Agents push data into the CRM, tools receive it: the pulse direction says so.
        const path = n.agent ? `M ${n.x} ${n.y} L ${CX} ${CY}` : `M ${CX} ${CY} L ${n.x} ${n.y}`;
        return (
          <g key={`l-${n.label}`}>
            <line x1={CX} y1={CY} x2={n.x} y2={n.y} stroke={color} strokeWidth="1.5" strokeDasharray={n.agent ? undefined : '4 4'} />
            <circle r="3.5" fill={n.agent ? 'var(--color-agent)' : 'var(--color-orange)'}>
              <animateMotion dur="2.6s" begin={`${(i * 0.45).toFixed(2)}s`} repeatCount="indefinite" path={path} />
              <animate attributeName="opacity" values="0;1;1;0" dur="2.6s" begin={`${(i * 0.45).toFixed(2)}s`} repeatCount="indefinite" />
            </circle>
          </g>
        );
      })}
      <circle cx={CX} cy={CY} r="70" fill="none" stroke="var(--color-orange)" opacity="0.5">
        <animate attributeName="r" values="70;96" dur="2.4s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="0.5;0" dur="2.4s" repeatCount="indefinite" />
      </circle>
      <circle cx={CX} cy={CY} r="70" fill="var(--color-orange)" />
      <text
        x={CX}
        y={centerSub ? CY - 2 : CY + 8}
        textAnchor="middle"
        className="font-display"
        fontSize="24"
        fontWeight="700"
        fill="var(--color-ink)"
      >
        {center}
      </text>
      {centerSub && (
        <text x={CX} y={CY + 20} textAnchor="middle" fontSize="13" fill="var(--color-ink)">
          {centerSub}
        </text>
      )}
      {placed.map((n) => (
        <g key={`n-${n.label}`}>
          <rect
            x={n.x - n.w / 2}
            y={n.y - 16}
            width={n.w}
            height="32"
            rx="16"
            fill={n.agent ? 'var(--color-agent)' : '#fff'}
            stroke={n.agent ? 'none' : 'var(--color-line-strong)'}
            style={{ filter: 'drop-shadow(0 4px 10px rgb(27 25 22 / 0.08))' }}
          />
          <text
            x={n.x}
            y={n.y + 5}
            textAnchor="middle"
            fontSize="14"
            fontWeight="600"
            fill={n.agent ? '#fff' : 'var(--color-ink)'}
          >
            {n.label}
          </text>
        </g>
      ))}
    </svg>
  );
}
