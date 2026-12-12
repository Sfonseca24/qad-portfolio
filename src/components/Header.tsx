import { useLocale, useTranslations } from "next-intl";
import { cv } from "@/content/profile";
import type { Locale } from "@/i18n/routing";
import { Link } from "@/i18n/navigation";
import LocaleSwitcher from "./LocaleSwitcher";

const items = ["3d", "build", "services", "about", "contact"] as const;

export default function Header() {
  const t = useTranslations("nav");
  const locale = useLocale() as Locale;

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-bg/80 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-5 py-4 md:px-8">
        <Link href="/" className="font-display text-lg font-semibold">
          santiago<span className="text-accent">.</span>
        </Link>
        <ul className="hidden items-center gap-6 text-sm text-muted md:flex">
          {items.map((key) => (
            <li key={key}>
              <Link href={`/${key}`} className="transition-colors hover:text-accent">
                {t(key)}
              </Link>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-3">
          <a
            href={cv[locale]}
            download
            className="rounded-full border border-accent px-3 py-1.5 font-mono text-xs text-accent transition-colors hover:bg-accent hover:text-bg"
          >
            {t("cv")} ↓
          </a>
          <LocaleSwitcher />
        </div>
      </nav>
    </header>
  );
}
