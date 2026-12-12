"use client";

import { useRef, useState } from "react";

type Pair = { label: string; before: string; after: string };
type Labels = { before: string; after: string; slider: string };

/**
 * Antes / después: el wireframe queda debajo y la pantalla final encima, recortada por el deslizador.
 * Se controla arrastrando sobre la imagen o con el control deslizante (teclado incluido).
 */
export default function CompareSlider({ pairs, labels }: { pairs: Pair[]; labels: Labels }) {
  const [active, setActive] = useState(0);
  const [pos, setPos] = useState(50);
  const frameRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const moveTo = (clientX: number) => {
    const rect = frameRef.current?.getBoundingClientRect();
    if (!rect) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.min(100, Math.max(0, Math.round(pct))));
  };

  const pair = pairs[active];

  return (
    <div className="grid items-start gap-10 md:grid-cols-[minmax(0,1fr)_minmax(0,360px)] md:gap-16">
      <div className="md:order-1 md:pt-6">
        <p className="font-mono text-sm text-accent">
          {String(active + 1).padStart(2, "0")} / {String(pairs.length).padStart(2, "0")}
        </p>
        <p className="mt-2 font-display text-5xl font-semibold md:text-6xl">{pair.label}</p>
        <div className="mt-6 flex items-center gap-4 font-mono text-xs text-muted">
          <span>{labels.before}</span>
          <span className="h-px w-12 bg-line" />
          <span className="text-accent">{labels.after}</span>
        </div>
      <div className="mt-10 flex flex-wrap gap-2" role="tablist">
        {pairs.map((p, i) => (
          <button
            key={p.label}
            role="tab"
            aria-selected={i === active}
            onClick={() => {
              setActive(i);
              setPos(50);
            }}
            className={`rounded-full border px-4 py-2 font-mono text-xs transition-colors ${
              i === active ? "border-accent bg-accent text-bg" : "border-line text-muted hover:border-accent hover:text-text"
            }`}
          >
            {p.label}
          </button>
        ))}
      </div>
      </div>

      <div className="mx-auto w-full max-w-[360px] md:order-2">
        <div
          ref={frameRef}
          className="relative aspect-[390/844] cursor-ew-resize touch-none overflow-hidden rounded-[2.5rem] border-[10px] border-[#0B0A08] bg-surface select-none"
          onPointerDown={(e) => {
            dragging.current = true;
            (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
            moveTo(e.clientX);
          }}
          onPointerMove={(e) => dragging.current && moveTo(e.clientX)}
          onPointerUp={() => (dragging.current = false)}
          onPointerCancel={() => (dragging.current = false)}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={pair.before} alt={`${labels.before}: ${pair.label}`} draggable={false} className="absolute inset-0 h-full w-full object-cover" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={pair.after}
            alt={`${labels.after}: ${pair.label}`}
            draggable={false}
            className="absolute inset-0 h-full w-full object-cover"
            style={{ clipPath: `inset(0 0 0 ${pos}%)` }}
          />
          <div className="pointer-events-none absolute inset-y-0 w-0.5 bg-accent" style={{ left: `${pos}%` }}>
            <span className="absolute top-1/2 left-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-accent bg-bg font-mono text-xs text-accent">
              ⇆
            </span>
          </div>
          <span className="pointer-events-none absolute top-3 left-3 rounded bg-bg/80 px-2 py-1 font-mono text-[10px] text-muted">{labels.before}</span>
          <span className="pointer-events-none absolute top-3 right-3 rounded bg-bg/80 px-2 py-1 font-mono text-[10px] text-accent">{labels.after}</span>
        </div>
        <label className="mt-4 block">
          <span className="sr-only">{labels.slider}</span>
          <input
            type="range"
            min={0}
            max={100}
            value={pos}
            onChange={(e) => setPos(Number(e.target.value))}
            className="w-full accent-[var(--accent)]"
          />
        </label>
      </div>
    </div>
  );
}
