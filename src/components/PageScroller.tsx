"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

type Page = { src: string; label: string };

/**
 * Muestra capturas de páginas completas dentro de un marco de navegador.
 * Al pasar el cursor, la página se desplaza sola hasta abajo; al hacer clic se abre a pantalla completa con scroll.
 */
export default function PageScroller({ pages, closeLabel }: { pages: Page[]; closeLabel: string }) {
  const [open, setOpen] = useState<number | null>(null);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <div className="grid gap-6 md:grid-cols-2">
        {pages.map((page, i) => (
          <Frame key={page.src} page={page} onOpen={() => setOpen(i)} />
        ))}
      </div>

      <AnimatePresence>
        {open !== null && (
          <motion.div
            className="fixed inset-0 z-[100] overflow-y-auto bg-bg/95 backdrop-blur"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(null)}
            role="dialog"
            aria-modal="true"
          >
            <button
              onClick={() => setOpen(null)}
              aria-label={closeLabel}
              className="fixed top-5 right-6 z-10 rounded-full border border-line bg-bg px-3 py-1 text-xl text-muted hover:text-accent"
            >
              ×
            </button>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={pages[open].src}
              alt={pages[open].label}
              onClick={(e) => e.stopPropagation()}
              className="mx-auto my-12 w-full max-w-5xl rounded-xl"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function Frame({ page, onOpen }: { page: Page; onOpen: () => void }) {
  const frameRef = useRef<HTMLButtonElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const [travel, setTravel] = useState(0); // cuántos px puede bajar la imagen dentro del marco
  const [hover, setHover] = useState(false);

  const measure = () => {
    const frame = frameRef.current;
    const img = imgRef.current;
    if (frame && img) setTravel(Math.max(0, img.offsetHeight - frame.offsetHeight));
  };

  useEffect(() => {
    // Si la imagen ya estaba cargada (caché) antes de que React se active, onLoad no se dispara: medir aquí
    if (imgRef.current?.complete) measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  // Velocidad constante: ~400 px por segundo, sin importar el largo de la página
  const duration = Math.max(1.5, travel / 400);

  return (
    <div>
      <div className="overflow-hidden rounded-2xl border border-line bg-surface transition-colors hover:border-accent">
        <div className="flex items-center gap-1.5 border-b border-line px-4 py-2.5">
          <span className="h-2.5 w-2.5 rounded-full bg-line" />
          <span className="h-2.5 w-2.5 rounded-full bg-line" />
          <span className="h-2.5 w-2.5 rounded-full bg-line" />
          <span className="ml-3 truncate font-mono text-xs text-muted">{page.label}</span>
        </div>
        <button
          ref={frameRef}
          onClick={onOpen}
          onMouseEnter={() => {
            measure();
            setHover(true);
          }}
          onMouseLeave={() => setHover(false)}
          onFocus={() => setHover(true)}
          onBlur={() => setHover(false)}
          className="relative block aspect-[4/3] w-full overflow-hidden"
          aria-label={page.label}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            ref={imgRef}
            src={page.src}
            alt={page.label}
            loading="lazy"
            onLoad={measure}
            className="absolute top-0 left-0 w-full ease-in-out"
            style={{
              transform: `translateY(${hover ? -travel : 0}px)`,
              transition: `transform ${hover ? duration : 0.8}s ease-in-out`,
            }}
          />
        </button>
      </div>
    </div>
  );
}
