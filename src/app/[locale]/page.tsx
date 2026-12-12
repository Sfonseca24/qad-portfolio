import { getTranslations, setRequestLocale } from "next-intl/server";
import HeroWorlds from "@/components/hero/HeroWorlds";
import ProjectCard from "@/components/ProjectCard";
import { featured } from "@/content/projects";

type Props = { params: Promise<{ locale: string }> };

export default async function Home({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("home");

  return (
    <>
      <section className="pt-16 pb-12 md:pt-20">
        <p className="font-mono text-sm text-muted">{t("eyebrow")}</p>
        <h1 className="mt-4 max-w-4xl text-5xl font-semibold leading-[1.05] md:text-7xl">{t("title")}</h1>
        <p className="mt-6 max-w-2xl text-lg text-muted">{t("lead")}</p>
      </section>

      <HeroWorlds labels={{ world3d: t("world3d"), worldBuild: t("worldBuild"), enter: t("enter") }} />

      <section className="mt-24">
        <h2 className="mb-8 text-2xl font-semibold">{t("featured")}</h2>
        <div className="grid gap-6 md:grid-cols-3">
          {featured().map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>
      </section>
    </>
  );
}
