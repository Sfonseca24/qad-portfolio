import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import PageIntro from "@/components/PageIntro";
import ProjectCard from "@/components/ProjectCard";
import { byWorld } from "@/content/projects";

type Props = { params: Promise<{ locale: string }> };

export const metadata: Metadata = { title: "Web & Automation" };

export default async function WorldBuild({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("worldBuild");

  return (
    <>
      <PageIntro eyebrow={t("eyebrow")} title={t("title")} lead={t("lead")} />
      <div className="grid gap-6 md:grid-cols-2">
        {byWorld("web").map((p) => (
          <ProjectCard key={p.slug} project={p} />
        ))}
      </div>

      <h2 className="mt-20 mb-8 font-mono text-xl text-accent">{t("lab")}</h2>
      <div className="grid gap-6 md:grid-cols-2">
        {byWorld("automation").map((p) => (
          <ProjectCard key={p.slug} project={p} />
        ))}
      </div>
    </>
  );
}
