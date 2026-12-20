import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaBand } from "@/components/cta-band";
import { Icon } from "@/components/icon";
import { JsonLd } from "@/components/json-ld";
import { ProjectCard } from "@/components/project-card";
import { ButtonLink, Chips, Container, Eyebrow } from "@/components/ui";
import { projects } from "@/data/site";
import { breadcrumbSchema, pageMetadata, projectSchema } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) return {};
  return pageMetadata({
    title: `${p.title}: ${p.category === "fullstack" ? "Full-Stack" : "Frontend"} Project`,
    description: `${p.summary} Built with ${p.tech.join(", ")}. Live demo included.`,
    path: `/projects/${p.slug}`,
  });
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();
  const others = projects.filter((p) => p.slug !== slug).slice(0, 3);

  return (
    <>
      <Container className="pt-10 md:pt-14">
        <Link href="/projects" className="inline-flex min-h-11 items-center gap-2 font-semibold text-muted hover:text-brand">
          <Icon name="back" className="size-4" /> All projects
        </Link>
        <div className="mt-6 max-w-3xl motion-safe:animate-rise">
          <Eyebrow>{project.category === "fullstack" ? "Full-stack project" : "Frontend project"}</Eyebrow>
          <h1 className="mt-5 text-4xl font-bold tracking-tight text-balance sm:text-5xl">{project.title}</h1>
          <p className="mt-5 text-lg leading-relaxed text-muted sm:text-xl">{project.summary}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href={project.live} external icon="external">Open live demo</ButtonLink>
            {project.repo && (
              <ButtonLink href={project.repo} external variant="ghost" icon="github">Source code</ButtonLink>
            )}
          </div>
        </div>

        <div className="mt-12 overflow-hidden rounded-[1.5rem] border border-line bg-sunken shadow-[0_30px_60px_-35px_rgb(0_0_0/0.5)]">
          <Image
            src={project.image.src}
            alt={project.image.alt}
            width={project.image.width}
            height={project.image.height}
            priority
            sizes="(min-width: 1152px) 1088px, 100vw"
            className="w-full"
          />
        </div>

        <div className="mt-14 grid gap-12 lg:grid-cols-[1.3fr_0.7fr]">
          <div>
            <h2 className="text-2xl font-bold tracking-tight">About the project</h2>
            <div className="mt-4 space-y-4 text-lg leading-relaxed text-muted">
              {project.description.map((d) => (
                <p key={d}>{d}</p>
              ))}
            </div>
            {project.features && (
              <>
                <h2 className="mt-12 text-2xl font-bold tracking-tight">Key features</h2>
                <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                  {project.features.map((f) => (
                    <li key={f} className="flex gap-3 rounded-2xl border border-line bg-surface p-4">
                      <Icon name="check" className="mt-0.5 size-5 shrink-0 text-brand" />
                      {f}
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>

          <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-card border border-line bg-surface p-6">
              <h2 className="text-lg font-bold">Built with</h2>
              <Chips items={project.tech} label="Technologies" className="mt-4" />
            </div>
            {project.demoLogins && (
              <div className="rounded-card border border-brand/40 bg-brand-soft p-6">
                <h2 className="flex items-center gap-2 text-lg font-bold">
                  <Icon name="key" className="size-5 text-brand" /> Demo login
                </h2>
                <p className="mt-1 text-sm text-muted">Use these to try the live demo.</p>
                <dl className="mt-4 divide-y divide-line/70 text-[0.95rem]">
                  {project.demoLogins.map((l) => (
                    <div key={l.role} className="grid grid-cols-[5.5rem_1fr] gap-2 py-2.5">
                      <dt className="font-semibold">{l.role}</dt>
                      <dd className="font-mono text-sm">
                        {l.username} <span className="text-muted">/</span> {l.password}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}
          </aside>
        </div>
      </Container>

      <section aria-labelledby="more-title" className="pt-24">
        <Container>
          <h2 id="more-title" className="text-2xl font-bold tracking-tight">More projects</h2>
          <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((p) => (
              <li key={p.slug}><ProjectCard project={p} /></li>
            ))}
          </ul>
        </Container>
      </section>

      <CtaBand />

      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Projects", path: "/projects" },
            { name: project.title, path: `/projects/${project.slug}` },
          ]),
          projectSchema(project),
        ]}
      />
    </>
  );
}
