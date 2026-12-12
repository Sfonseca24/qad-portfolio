type Group = { title: string; screens: { src: string; label: string }[] };

/**
 * Flujo de usuario: las pantallas en orden, agrupadas por etapa, en una fila con scroll horizontal.
 */
export default function FlowStrip({ groups }: { groups: Group[] }) {
  let step = 0;
  return (
    <div className="-mx-5 overflow-x-auto px-5 pb-4 md:-mx-8 md:px-8">
      <div className="flex w-max gap-10">
        {groups.map((group) => (
          <div key={group.title}>
            <p className="mb-4 flex items-center gap-3 font-mono text-xs text-accent">
              {group.title}
              <span className="h-px w-16 bg-line" />
            </p>
            <div className="flex gap-4">
              {group.screens.map((s) => {
                step += 1;
                return (
                  <figure key={s.src} className="w-40 shrink-0 md:w-44">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={s.src}
                      alt={s.label}
                      loading="lazy"
                      className="aspect-[390/844] w-full rounded-2xl border border-line object-cover"
                    />
                    <figcaption className="mt-2 font-mono text-[11px] text-muted">
                      {String(step).padStart(2, "0")} · {s.label}
                    </figcaption>
                  </figure>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
