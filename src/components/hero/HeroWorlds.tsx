"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { Link } from "@/i18n/navigation";
import FlowNodes from "./FlowNodes";

// El 3D se carga solo en el navegador y en un bloque aparte, para no frenar la primera carga
const PhoneScene = dynamic(() => import("./PhoneScene"), {
  ssr: false,
  loading: () => <div className="h-full w-full animate-pulse bg-bg/40" />,
});

type Side = "3d" | "build" | null;

type Labels = { world3d: string; worldBuild: string; enter: string };

export default function HeroWorlds({ labels }: { labels: Labels }) {
  const [active, setActive] = useState<Side>(null);

  // Al pasar el cursor, el sitio "previsualiza" el mundo (acento y fondo)
  const preview = (side: Side) => {
    setActive(side);
    document.documentElement.dataset.world = side ?? "neutral";
  };

  const grow = (side: Exclude<Side, null>) =>
    active === side ? "md:flex-[1.6]" : active ? "md:flex-[0.9]" : "md:flex-1";

  return (
    <section className="flex flex-col gap-4 md:h-[72vh] md:min-h-[520px] md:flex-row" onMouseLeave={() => preview(null)}>
      <Link
        href="/3d"
        onMouseEnter={() => preview("3d")}
        onFocus={() => preview("3d")}
        className={`group relative h-[60vh] overflow-hidden rounded-3xl border border-line bg-surface transition-[flex,border-color] duration-500 ease-out hover:border-accent-3d md:h-auto ${grow("3d")}`}
      >
        <div className="absolute inset-0">
          <PhoneScene active={active === "3d"} />
        </div>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-surface via-surface/70 to-transparent p-8 pt-24">
          <p className="font-mono text-sm text-accent-3d">QAD Studios</p>
          <h2 className="mt-2 text-3xl font-semibold md:text-4xl">{labels.world3d}</h2>
          <p className="mt-4 text-sm text-muted transition-colors group-hover:text-accent-3d">{labels.enter} →</p>
        </div>
      </Link>

      <Link
        href="/build"
        onMouseEnter={() => preview("build")}
        onFocus={() => preview("build")}
        className={`group relative h-[60vh] overflow-hidden rounded-3xl border border-line bg-surface transition-[flex,border-color] duration-500 ease-out hover:border-accent-build md:h-auto ${grow("build")}`}
      >
        <div className="absolute inset-0 flex items-start justify-center p-6 pt-10 md:p-10">
          <div className="w-full max-w-[520px]">
            <FlowNodes />
          </div>
        </div>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-surface via-surface/70 to-transparent p-8 pt-24">
          <p className="font-mono text-sm text-accent-build">{"</>"} + n8n</p>
          <h2 className="mt-2 text-3xl font-semibold md:text-4xl">{labels.worldBuild}</h2>
          <p className="mt-4 text-sm text-muted transition-colors group-hover:text-accent-build">{labels.enter} →</p>
        </div>
      </Link>
    </section>
  );
}
