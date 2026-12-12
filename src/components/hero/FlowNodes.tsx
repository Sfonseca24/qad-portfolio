/**
 * Flujo de nodos tipo n8n animado con SVG puro (sin JS).
 * Ciclo de 4 s: Form → n8n, luego n8n → AI y n8n → WhatsApp en paralelo.
 */

const LINE = "#3a312a";
const BLUE = "#5B9BC4";
const SURFACE = "#221C18";
const TEXT = "#F3F0EF";
const CYCLE = "4s";

type Node = { id: string; x: number; y: number; label: string; sub: string; glow: string };

// glow = keyTimes en que el nodo se enciende dentro del ciclo
const nodes: Node[] = [
  { id: "form", x: 30, y: 125, label: "Form", sub: "trigger", glow: "0;0.04;0.2;1" },
  { id: "n8n", x: 165, y: 125, label: "n8n", sub: "workflow", glow: "0;0.25;0.45;1" },
  { id: "ai", x: 300, y: 50, label: "AI agent", sub: "classify", glow: "0;0.5;0.7;1" },
  { id: "wa", x: 300, y: 200, label: "WhatsApp", sub: "notify", glow: "0;0.5;0.7;1" },
];

const W = 110;
const H = 50;

const edges = [
  { id: "e1", d: `M${30 + W},150 C${150},150 ${150},150 165,150`, keyPoints: "0;1;1", keyTimes: "0;0.25;1" },
  { id: "e2", d: `M${165 + W},140 C300,140 270,75 300,75`, keyPoints: "0;0;1;1", keyTimes: "0;0.3;0.55;1" },
  { id: "e3", d: `M${165 + W},160 C300,160 270,225 300,225`, keyPoints: "0;0;1;1", keyTimes: "0;0.3;0.55;1" },
];

export default function FlowNodes() {
  return (
    <svg viewBox="0 0 440 290" className="h-full w-full" role="img" aria-label="Automation workflow: form to n8n to AI agent and WhatsApp">
      {edges.map((e) => (
        <path key={e.id} id={e.id} d={e.d} fill="none" stroke={LINE} strokeWidth={2} />
      ))}

      {edges.map((e) => (
        <circle key={`p-${e.id}`} r={4.5} fill={BLUE}>
          <animateMotion dur={CYCLE} repeatCount="indefinite" keyPoints={e.keyPoints} keyTimes={e.keyTimes} calcMode="linear">
            <mpath href={`#${e.id}`} />
          </animateMotion>
          <animate
            attributeName="opacity"
            dur={CYCLE}
            repeatCount="indefinite"
            values={e.id === "e1" ? "1;1;0;0" : "0;1;1;0;0"}
            keyTimes={e.id === "e1" ? "0;0.25;0.26;1" : "0;0.3;0.55;0.56;1"}
          />
        </circle>
      ))}

      {nodes.map((n) => (
        <g key={n.id}>
          <rect x={n.x} y={n.y} width={W} height={H} rx={10} fill={SURFACE} stroke={LINE} strokeWidth={1.5}>
            <animate attributeName="stroke" dur={CYCLE} repeatCount="indefinite" values={`${LINE};${BLUE};${LINE};${LINE}`} keyTimes={n.glow} />
          </rect>
          <circle cx={n.x + 16} cy={n.y + H / 2} r={5} fill={BLUE} opacity={0.85} />
          <text x={n.x + 28} y={n.y + 22} fill={TEXT} fontSize={13} fontFamily="var(--font-mono)">
            {n.label}
          </text>
          <text x={n.x + 28} y={n.y + 37} fill="#CDCCCA" fontSize={10} fontFamily="var(--font-mono)" opacity={0.7}>
            {n.sub}
          </text>
        </g>
      ))}

      <text x={30} y={275} fill={BLUE} fontSize={11} fontFamily="var(--font-mono)">
        ✓ executed · 3 nodes · 412ms
        <animate attributeName="opacity" dur={CYCLE} repeatCount="indefinite" values="0;0;1;1;0" keyTimes="0;0.6;0.65;0.95;1" />
      </text>
    </svg>
  );
}
