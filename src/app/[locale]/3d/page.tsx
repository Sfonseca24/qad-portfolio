import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import PageIntro from "@/components/PageIntro";
import ProjectCard from "@/components/ProjectCard";
import { byWorld } from "@/content/projects";

type Props = { params: Promise<{ locale: string }> };

export const metadata: Metadata = { title: "QAD Studios" };

export default async function World3D({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("world3d");

  return (
    <>
      <PageIntro eyebrow={t("eyebrow")} title={t("title")} lead={t("lead")} />
      <div className="grid gap-6 md:grid-cols-2">
        {byWorld("3d").map((p) => (
          <ProjectCard key={p.slug} project={p} />
        ))}
      </div>
    </>
  );
}
