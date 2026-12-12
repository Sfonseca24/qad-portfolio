"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

type Item = { src: string; alt: string };
type Labels = { close: string; prev: string; next: string };

/**
 * Galería en grilla: la primera imagen va grande, el resto en dos columnas.
 * Al hacer clic se abre en pantalla completa (flechas del teclado y Esc funcionan).
 */
export default function Gallery({ items, labels, variant = "default" }: { items: Item[]; labels: Labels; variant?: "default" | "phones" }) {
  const phones = variant === "phones";
  const [open, setOpen] = useState<number | null>(null);

  const go = useCallback(
    (dir: 1 | -1) => setOpen((i) => (i === null ? i : (i + dir + items.length) % items.length)),
    [items.length],
  );

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, go]);

  return (
    <>
      <div className={phones ? "grid grid-cols-2 gap-4 md:grid-cols-3" : "grid gap-4 md:grid-cols-2"}>
        {items.map((item, i) => (
          <motion.button
            key={item.src}
            onClick={() => setOpen(i)}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className={`group overflow-hidden rounded-2xl border border-line bg-surface ${i === 0 && !phones ? "md:col-span-2" : ""}`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={item.src}
              alt={item.alt}
              loading="lazy"
              className={`w-full transition-transform duration-700 group-hover:scale-[1.03] ${phones ? "h-auto" : "aspect-[3/2] object-cover"}`}
            />
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {open !== null && (
          <motion.div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-bg/95 p-4 backdrop-blur"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(null)}
            role="dialog"
            aria-modal="true"
          >
            <motion.img
              key={items[open].src}
              src={items[open].src}
              alt={items[open].alt}
              className="max-h-[88vh] max-w-full rounded-xl object-contain"
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
            />
            <p className="absolute bottom-6 left-1/2 -translate-x-1/2 font-mono text-xs text-muted">
              {items[open].alt} · {open + 1}/{items.length}
            </p>
            <button onClick={() => setOpen(null)} aria-label={labels.close} className="absolute top-5 right-6 text-2xl text-muted hover:text-accent">
              ×
            </button>
            {items.length > 1 && (
              <>
                <button
                  onClick={(e) => (e.stopPropagation(), go(-1))}
                  aria-label={labels.prev}
                  className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full border border-line px-4 py-3 text-muted hover:border-accent hover:text-accent"
                >
                  ←
                </button>
                <button
                  onClick={(e) => (e.stopPropagation(), go(1))}
                  aria-label={labels.next}
                  className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full border border-line px-4 py-3 text-muted hover:border-accent hover:text-accent"
                >
                  →
                </button>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
