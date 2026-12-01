/**
 * Plano en corte de una planta industrial. Cada letra (A–F) señala el
 * elemento que corresponde a un servicio de `site.ts`. Las líneas se trazan
 * una vez al cargar (desactivado con prefers-reduced-motion).
 */

type StrokeProps = { d: string; delay: number; width?: number; color?: string };

function Stroke({ d, delay, width = 1.6, color = "var(--color-line)" }: StrokeProps) {
  return (
    <path
      d={d}
      pathLength={1}
      className="plan-stroke"
      style={{ animationDelay: `${delay}s` }}
      fill="none"
      stroke={color}
      strokeWidth={width}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  );
}

const INK = "var(--color-ink)";
const SIGNAL = "var(--color-signal)";

const hatch = Array.from({ length: 21 }, (_, i) => {
  const x = 40 + i * 24;
  return `M${x} 412 L${x + 12} 400`;
}).join(" ");

const motorFins = Array.from({ length: 7 }, (_, i) => {
  const x = 224 + i * 14;
  return `M${x} 330 V382`;
}).join(" ");

const sprinklerHeads = [100, 170, 240, 310, 380]
  .map((x) => `M${x} 92 V101 M${x - 6} 107 L${x} 101 L${x + 6} 107 Z`)
  .join(" ");

const breakers = [214, 228, 242, 256, 270, 284]
  .map((y) => `M60 ${y} H80 M100 ${y} H120`)
  .join(" ");

const marks = [
  { ref: "A", cx: 250, cy: 290, to: "M253 302 L262 326" },
  { ref: "B", cx: 165, cy: 180, to: "M155 188 L131 205" },
  { ref: "C", cx: 482, cy: 372, to: "M488 383 L500 405" },
  { ref: "D", cx: 470, cy: 32, to: "M467 44 L455 110" },
  { ref: "E", cx: 110, cy: 32, to: "M108 44 L102 100" },
  { ref: "F", cx: 440, cy: 456, to: "M440 444 L440 431" },
];

export function PlantDrawing({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 560 472" className={className} aria-hidden="true" focusable="false">
      {/* Estructura: cubierta, muros, piso y losa */}
      <Stroke d="M30 70 L280 30 L530 70 M20 70 H540 M280 30 V70 M155 50 V70 M405 50 V70" delay={0} width={2.2} color={INK} />
      <Stroke d="M30 70 V400 M530 70 V400 M20 400 H540 M20 412 H540" delay={0.1} width={2.2} color={INK} />
      <Stroke d={hatch} delay={0.7} width={0.8} color={INK} />

      {/* E · Red de rociadores */}
      <Stroke d={`M60 92 H500 ${sprinklerHeads}`} delay={0.3} />

      {/* D · Climatización */}
      <Stroke d="M410 70 V110 M490 70 V110 M400 110 H500 V146 H400 Z M412 122 H488 M412 132 H488" delay={0.45} />

      {/* B · Tablero eléctrico y tubería */}
      <Stroke d={`M90 70 V200 M50 200 H130 V330 H50 Z M90 200 V330 ${breakers}`} delay={0.4} />

      {/* A · Motor, acople y bomba */}
      <Stroke
        d={`M195 386 H405 V397 H195 Z M210 326 H320 V386 H210 Z M200 336 H210 V376 H200 Z ${motorFins} M320 356 H332 M332 348 H342 V364 H332 Z M342 356 a28 28 0 1 0 56 0 a28 28 0 1 0 -56 0`}
        delay={0.55}
      />
      <Stroke d="M370 328 V250 H530 M398 368 H430 V400 M440 242 L460 258 V242 L440 258 Z" delay={0.75} />

      {/* F · Cota general */}
      <Stroke d="M30 431 H530 M30 423 V439 M530 423 V439" delay={0.9} width={0.9} color={INK} />
      <text
        x="280"
        y="452"
        textAnchor="middle"
        className="plan-mark"
        style={{ animationDelay: "1.2s", fontFamily: "var(--font-display)" }}
        fontSize="14"
        fill={INK}
      >
        24,00 m
      </text>

      {/* Referencias */}
      {marks.map((m, i) => (
        <g key={m.ref} className="plan-mark" style={{ animationDelay: `${1.3 + i * 0.08}s`, transformBox: "fill-box", transformOrigin: "center" }}>
          <path d={m.to} stroke={SIGNAL} strokeWidth={1.2} fill="none" />
          <circle cx={m.cx} cy={m.cy} r={12} fill="var(--color-paper)" stroke={SIGNAL} strokeWidth={1.6} />
          <text
            x={m.cx}
            y={m.cy + 5}
            textAnchor="middle"
            fontSize="14"
            fontWeight="700"
            fill={SIGNAL}
            style={{ fontFamily: "var(--font-display)" }}
          >
            {m.ref}
          </text>
        </g>
      ))}
    </svg>
  );
}
