import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/data/site";
import { Icon } from "./icon";

const label = { fullstack: "Full-stack", frontend: "Frontend" } as const;

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-card border border-line bg-surface transition-shadow duration-300 hover:shadow-[0_18px_40px_-20px_rgb(0_0_0/0.35)]">
      <div className="relative overflow-hidden border-b border-line bg-sunken">
        <Image
          src={project.image.src}
          alt={project.image.alt}
          width={project.image.width}
          height={project.image.height}
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="aspect-[16/8] w-full object-cover object-top transition-transform duration-500 motion-safe:group-hover:scale-[1.03]"
        />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand">{label[project.category]}</p>
        <h3 className="mt-2 text-xl font-bold tracking-tight">
          <Link href={`/projects/${project.slug}`} className="after:absolute after:inset-0 focus-visible:outline-none">
            {project.title}
          </Link>
        </h3>
        <p className="mt-2 leading-relaxed text-muted">{project.summary}</p>
        <ul className="mt-5 flex flex-wrap gap-x-4 gap-y-1 text-sm font-medium text-muted" aria-label="Technologies">
          {project.tech.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
        <p className="mt-auto flex items-center gap-2 pt-6 text-sm font-semibold text-brand">
          View case study
          <Icon name="arrow" className="size-4 transition-transform motion-safe:group-hover:translate-x-1" />
        </p>
      </div>
    </article>
  );
}
