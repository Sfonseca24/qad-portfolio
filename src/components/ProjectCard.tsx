import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import type { Project } from "@/content/projects";
import type { Locale } from "@/i18n/routing";

const worldColor: Record<Project["world"], string> = {
  "3d": "text-accent-3d",
  web: "text-accent-build",
  automation: "text-accent-build",
};

export default function ProjectCard({ project }: { project: Project }) {
  const locale = useLocale() as Locale;
  const t = useTranslations("project");

  return (
    <Link
      href={`/work/${project.slug}`}
      className="group block overflow-hidden rounded-2xl border border-line bg-surface transition-colors hover:border-accent"
    >
      <div className="aspect-video bg-bg">
        {project.cover &&
          (project.cover.endsWith(".mp4") ? (
            <video src={project.cover} muted loop autoPlay playsInline className="h-full w-full object-cover" />
          ) : (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={project.cover} alt="" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
          ))}
      </div>
      <div className="p-5">
        <p className={`font-mono text-xs ${worldColor[project.world]}`}>
          {project.world} · {project.year}
          {project.status === "in-progress" && ` · ${t("inProgress")}`}
        </p>
        <h3 className="mt-2 text-xl font-semibold">{project.title[locale]}</h3>
        <p className="mt-2 text-sm text-muted">{project.summary[locale]}</p>
      </div>
    </Link>
  );
}
