import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import Gallery from "@/components/Gallery";
import PageScroller from "@/components/PageScroller";
import CompareSlider from "@/components/CompareSlider";
import FlowStrip from "@/components/FlowStrip";
import CodeBlock from "@/components/CodeBlock";
import { getProject, projects } from "@/content/projects";
import { routing, type Locale } from "@/i18n/routing";

type Props = { params: Promise<{ locale: string; slug: string }> };

export function generateStaticParams() {
  return routing.locales.flatMap((locale) => projects.map((p) => ({ locale, slug: p.slug })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  const l = locale as Locale;
  return {
    title: p.title[l],
    description: p.summary[l],
    openGraph: p.cover ? { images: [p.cover] } : undefined,
  };
}

export default async function ProjectPage({ params }: Props) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const project = getProject(slug);
  if (!project) notFound();

  const t = await getTranslations("project");
  const l = locale as Locale;
  const back = project.world === "3d" ? "/3d" : "/build";
  const vertical = project.video?.orientation === "vertical";
  const links = Object.entries(project.links ?? {}).filter(([, href]) => Boolean(href)) as [string, string][];

  const info = (
    <div>
      <p className="font-mono text-sm text-accent">
        {project.world === "3d" ? "QAD Studios" : project.world} · {project.year}
      </p>
      <h1 className="mt-3 text-4xl font-semibold leading-tight md:text-6xl">{project.title[l]}</h1>
      <p className="mt-5 max-w-xl text-lg text-muted">{project.summary[l]}</p>

      <dl className="mt-10 grid gap-6 border-t border-line pt-8 text-sm">
        {project.role && (
          <div>
            <dt className="font-mono text-xs text-muted">{t("role")}</dt>
            <dd className="mt-1 text-text">{project.role[l]}</dd>
          </div>
        )}
        <div>
          <dt className="font-mono text-xs text-muted">{t("tools")}</dt>
          <dd className="mt-2 flex flex-wrap gap-2">
            {project.tools.map((tool) => (
              <span key={tool} className="rounded border border-line px-2 py-0.5 font-mono text-xs text-accent">
                {tool}
              </span>
            ))}
          </dd>
        </div>
      </dl>

      {links.length > 0 && (
        <div className="mt-8 flex flex-wrap gap-3">
          {links.map(([key, href]) => (
            <a
              key={key}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-line px-4 py-2 font-mono text-xs text-text transition-colors hover:border-accent hover:text-accent"
            >
              {t(`link.${key}`)} ↗
            </a>
          ))}
        </div>
      )}

      {project.credits && <p className="mt-8 max-w-md text-xs text-muted/70">{project.credits[l]}</p>}
      {project.kind === "personal" && <p className="mt-8 max-w-md text-xs text-muted/70">{t("personalNote")}</p>}
    </div>
  );

  return (
    <article className="pt-10">
      <Link href={back} className="inline-block font-mono text-sm text-muted hover:text-accent">
        ← {t("back")}
      </Link>

      {project.video && vertical ? (
        // Video vertical: video a un lado, información al otro
        <section className="mt-10 grid items-center gap-10 md:grid-cols-[minmax(0,380px)_1fr] md:gap-16">
          <video
            src={project.video.src}
            poster={project.video.poster}
            autoPlay
            muted
            loop
            playsInline
            controls
            preload="metadata"
            className="mx-auto aspect-[9/16] w-full max-w-[380px] rounded-3xl border border-line bg-surface object-cover"
          />
          {info}
        </section>
      ) : (
        <>
          <section className="mt-10">{info}</section>
          {project.video && (
            <video
              src={project.video.src}
              poster={project.video.poster}
              autoPlay
              muted
              loop
              playsInline
              controls
              preload="metadata"
              className="mt-12 aspect-video w-full rounded-3xl border border-line bg-surface object-cover"
            />
          )}
        </>
      )}

      {project.hero && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={project.hero.src} alt={project.hero.alt[l]} className="mt-16 w-full rounded-3xl border border-line object-cover" />
      )}

      {project.compare && project.compare.length > 0 && (
        <section className="mt-24">
          <h2 className="text-2xl font-semibold">{t("compare")}</h2>
          <p className="mt-2 mb-10 max-w-2xl text-sm text-muted">{t("compareHint")}</p>
          <CompareSlider
            pairs={project.compare.map((c) => ({ label: c.label[l], before: c.before, after: c.after }))}
            labels={{ before: t("wireframe"), after: t("finalUi"), slider: t("compareSlider") }}
          />
        </section>
      )}

      {project.flow && project.flow.length > 0 && (
        <section className="mt-24">
          <h2 className="text-2xl font-semibold">{t("flow")}</h2>
          <p className="mt-2 mb-8 max-w-2xl text-sm text-muted">{t("flowHint")}</p>
          <FlowStrip
            groups={project.flow.map((g) => ({ title: g.title[l], screens: g.screens.map((s) => ({ src: s.src, label: s.label[l] })) }))}
          />
        </section>
      )}

      {project.pages && project.pages.length > 0 && (
        <section className="mt-24">
          <h2 className="text-2xl font-semibold">{t("pages")}</h2>
          <p className="mt-2 mb-8 max-w-2xl text-sm text-muted">
            {t("pagesHint")}
            {project.pagesDraft && ` ${t("pagesDraft")}`}
          </p>
          <PageScroller pages={project.pages.map((pg) => ({ src: pg.src, label: pg.label[l] }))} closeLabel={t("close")} />
        </section>
      )}

      {project.gallery && project.gallery.length > 0 && (
        <section className="mt-24">
          <h2 className="mb-8 text-2xl font-semibold">
            {project.galleryTitle ? project.galleryTitle[l] : project.world === "3d" ? t("gallery") : t("galleryWeb")}
          </h2>
          <Gallery
            variant={project.galleryVariant}
            items={project.gallery.map((g) => ({ src: g.src, alt: g.alt[l] }))}
            labels={{ close: t("close"), prev: t("prev"), next: t("next") }}
          />
        </section>
      )}
      {project.code && project.code.length > 0 && (
        <section className="mt-24">
          <h2 className="text-2xl font-semibold">{t("code")}</h2>
          <p className="mt-2 mb-8 max-w-2xl text-sm text-muted">{t("codeHint")}</p>
          <div className="grid gap-6">
            {project.code.map((c) => (
              <CodeBlock
                key={c.file}
                title={c.title[l]}
                file={c.file}
                lang={c.lang}
                code={c.code}
                draft={c.draft}
                labels={{ copy: t("copy"), copied: t("copied"), draft: t("codeDraft") }}
              />
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
