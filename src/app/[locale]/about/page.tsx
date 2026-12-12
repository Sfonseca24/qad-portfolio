import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import PageIntro from "@/components/PageIntro";
import { availability, bio, cv, education, experience, languages, photo, skills } from "@/content/profile";
import type { Locale } from "@/i18n/routing";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "about" });
  return { title: t("title") };
}

export default async function AboutPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("about");
  const l = locale as Locale;

  return (
    <>
      <PageIntro eyebrow={t("eyebrow")} title={t("headline")} />

      <section className="grid gap-12 md:grid-cols-[minmax(0,280px)_1fr] md:gap-16">
        <div>
          {photo ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={photo} alt="Santiago Fonseca" className="aspect-[4/5] w-full rounded-3xl border border-line object-cover object-top" />
          ) : (
            <div className="flex aspect-[4/5] w-full items-center justify-center rounded-3xl border border-line bg-surface font-display text-6xl font-semibold text-accent">
              SF
            </div>
          )}
          <p className="mt-6 flex items-start gap-2 text-sm text-text">
            <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#5FB37A]" aria-hidden="true" />
            {availability[l]}
          </p>
          <div className="mt-6 flex flex-col gap-3">
            <a
              href={cv[l]}
              download
              className="rounded-full bg-accent px-5 py-3 text-center font-mono text-sm text-bg transition-opacity hover:opacity-90"
            >
              {t("cv")} ↓
            </a>
            <Link href="/contact" className="rounded-full border border-line px-5 py-3 text-center font-mono text-sm hover:border-accent hover:text-accent">
              {t("contactCta")}
            </Link>
          </div>
        </div>

        <div className="max-w-2xl space-y-5 text-lg leading-relaxed text-muted">
          {bio[l].map((p, i) => (
            <p key={i} className={i === 0 ? "text-text" : ""}>
              {p}
            </p>
          ))}
        </div>
      </section>

      <section className="mt-24">
        <h2 className="mb-8 text-2xl font-semibold">{t("experience")}</h2>
        <ol className="border-l border-line">
          {experience.map((job) => (
            <li key={job.role.en + job.period.en} className="relative pb-10 pl-8 last:pb-0">
              <span className="absolute top-2 -left-[5px] h-2.5 w-2.5 rounded-full bg-accent" aria-hidden="true" />
              <p className="font-mono text-xs text-muted">{job.period[l]}</p>
              <h3 className="mt-1 text-xl font-semibold">
                {job.role[l]} <span className="font-normal text-muted">· {job.org}</span>
              </h3>
              <ul className="mt-3 space-y-1.5 text-muted">
                {job.points.map((pt) => (
                  <li key={pt.en}>{pt[l]}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-24 grid gap-16 md:grid-cols-2">
        <div>
          <h2 className="mb-8 text-2xl font-semibold">{t("skills")}</h2>
          <div className="space-y-6">
            {skills.map((s) => (
              <div key={s.group.en}>
                <p className="mb-2 font-mono text-xs text-muted">{s.group[l]}</p>
                <div className="flex flex-wrap gap-2">
                  {s.items.map((item) => (
                    <span key={item} className="rounded border border-line px-2 py-1 font-mono text-xs text-accent">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
        <div>
          <h2 className="mb-8 text-2xl font-semibold">{t("education")}</h2>
          <ul className="space-y-5">
            {education.map((e) => (
              <li key={e.title.en}>
                <p className="font-semibold">{e.title[l]}</p>
                <p className="text-sm text-muted">
                  {e.org} · {e.period}
                </p>
              </li>
            ))}
          </ul>
          <h2 className="mt-12 mb-6 text-2xl font-semibold">{t("languages")}</h2>
          <ul className="space-y-2">
            {languages.map((lang) => (
              <li key={lang.name.en} className="flex justify-between border-b border-line pb-2">
                <span>{lang.name[l]}</span>
                <span className="font-mono text-sm text-muted">{lang.level[l]}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
