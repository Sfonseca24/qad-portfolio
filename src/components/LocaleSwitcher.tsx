"use client";

import { useLocale } from "next-intl";
import { useParams } from "next/navigation";
import { usePathname, useRouter } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";

export default function LocaleSwitcher() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const params = useParams();

  return (
    <div className="flex gap-1 font-mono text-xs">
      {routing.locales.map((l) => (
        <button
          key={l}
          onClick={() =>
            // @ts-expect-error -- params de rutas dinámicas coinciden con el pathname actual
            router.replace({ pathname, params }, { locale: l })
          }
          aria-pressed={l === locale}
          className={`rounded px-2 py-1 uppercase transition-colors ${
            l === locale ? "bg-accent text-bg" : "text-muted hover:text-text"
          }`}
        >
          {l}
        </button>
      ))}
    </div>
  );
}
