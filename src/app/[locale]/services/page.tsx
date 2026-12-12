import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import PageIntro from "@/components/PageIntro";
import { process, services } from "@/content/profile";
import type { Locale } from "@/i18n/routing";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "services" });
  return { title: t("title") };
}

export default async function ServicesPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("services");
  const l = locale as Locale;

  const groups = [
    { world: "3d" as const, label: "QAD Studios · 3D", color: "text-accent-3d", border: "hover:border-accent-3d" },
    { world: "build" as const, label: t("buildLabel"), color: "text-accent-build", border: "hover:border-accent-build" },
  ];

  return (
    <>
      <PageIntro eyebrow={t("eyebrow")} title={t("title")} lead={t("lead")} />

      <div className="space-y-16">
        {groups.map((g) => (
          <section key={g.world}>
            <p className={`mb-6 font-mono text-sm ${g.color}`}>{g.label}</p>
            <div className="grid gap-4 md:grid-cols-3">
              {services
                .filter((s) => s.world === g.world)
                .map((s, i) => (
                  <article key={s.title.en} className={`rounded-2xl border border-line bg-surface p-6 transition-colors ${g.border}`}>
                    <p className={`font-mono text-xs ${g.color}`}>{String(i + 1).padStart(2, "0")}</p>
                    <h2 className="mt-3 text-xl font-semibold">{s.title[l]}</h2>
                    <p className="mt-3 text-sm leading-relaxed text-muted">{s.text[l]}</p>
                  </article>
                ))}
            </div>
          </section>
        ))}
      </div>

      <section className="mt-24">
        <h2 className="mb-8 text-2xl font-semibold">{t("process")}</h2>
        <ol className="grid gap-6 md:grid-cols-4">
          {process.map((step, i) => (
            <li key={step.title.en} className="border-t border-line pt-5">
              <p className="font-mono text-xs text-accent">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="mt-2 text-lg font-semibold">{step.title[l]}</h3>
              <p className="mt-2 text-sm text-muted">{step.text[l]}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-24 flex flex-col items-start gap-6 rounded-3xl border border-line bg-surface p-8 md:flex-row md:items-center md:justify-between md:p-10">
        <div>
          <h2 className="text-2xl font-semibold md:text-3xl">{t("ctaTitle")}</h2>
          <p className="mt-2 text-muted">{t("ctaText")}</p>
        </div>
        <Link href="/contact" className="shrink-0 rounded-full bg-accent px-6 py-3 font-mono text-sm text-bg hover:opacity-90">
          {t("cta")} →
        </Link>
      </section>
    </>
  );
}
