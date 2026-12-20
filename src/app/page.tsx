import Image from "next/image";
import Link from "next/link";
import { CtaBand } from "@/components/cta-band";
import { Icon } from "@/components/icon";
import { JsonLd } from "@/components/json-ld";
import { ProjectCard } from "@/components/project-card";
import { ButtonLink, Container, Eyebrow, SectionHeading } from "@/components/ui";
import { coreStack, projects, services, site } from "@/data/site";
import { ids } from "@/lib/seo";

export default function HomePage() {
  const featured = projects.filter((p) => p.featured);
  const facts = [
    { label: "Focus", value: "Full-stack web development" },
    { label: "Stacks", value: "MERN and PHP / MySQL" },
    { label: "Education", value: "BS Computer Science, University of Peshawar" },
    { label: "Based in", value: `${site.location.city}, ${site.location.country}` },
    { label: "Projects live", value: `${projects.length} with live demos` },
    { label: "Status", value: "Available for freelance work" },
  ];

  return (
    <>
      {/* Hero */}
      <section aria-labelledby="hero-title" className="relative overflow-hidden">
        <div aria-hidden="true" className="absolute inset-x-0 top-0 -z-10 h-[38rem] bg-gradient-to-b from-brand-soft/70 to-transparent" />
        <Container className="grid items-center gap-12 pt-12 pb-20 md:pt-20 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <div className="motion-safe:animate-rise">
            {site.available && (
              <p className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-1.5 text-sm font-medium">
                <span className="relative flex size-2.5">
                  <span className="absolute inline-flex size-full rounded-full bg-brand opacity-60 motion-safe:animate-ping" />
                  <span className="relative inline-flex size-2.5 rounded-full bg-brand" />
                </span>
                Available for freelance projects
              </p>
            )}
            <h1 id="hero-title" className="mt-6 text-[2.6rem] leading-[1.05] font-extrabold tracking-tight text-balance sm:text-6xl lg:text-[4.25rem]">
              {site.name}
              <span className="mt-3 block text-brand">Full-Stack Web Developer</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted text-pretty sm:text-xl">
              I build fast, responsive websites and web applications with the <strong className="font-semibold text-ink">MERN stack</strong> and{" "}
              <strong className="font-semibold text-ink">PHP and MySQL</strong>, from business landing pages to management systems with
              logins, roles and dashboards.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <ButtonLink href="/projects" iconEnd="arrow">
                See my projects
              </ButtonLink>
              <ButtonLink href={site.cv} variant="ghost" icon="download" download="Waqas-Ahmad-Shah-CV.pdf">
                Download CV
              </ButtonLink>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-sm motion-safe:animate-rise lg:max-w-none">
            <div aria-hidden="true" className="absolute -inset-2 translate-x-3 translate-y-3 rounded-[2rem] border-2 border-brand sm:-inset-3 sm:translate-x-5 sm:translate-y-5" />
            <div className="relative overflow-hidden rounded-[2rem] bg-sunken shadow-[0_30px_60px_-30px_rgb(0_0_0/0.45)]">
              <Image
                src={site.portrait}
                alt={`Portrait of ${site.name}`}
                width={800}
                height={1000}
                priority
                sizes="(min-width: 1024px) 420px, 384px"
                className="aspect-[4/5] w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 left-3 rounded-2xl border border-line bg-surface px-5 py-4 shadow-lg sm:-left-8">
              <p className="text-3xl font-extrabold text-brand">{projects.length}</p>
              <p className="text-sm font-medium text-muted">projects with live demos</p>
            </div>
          </div>
        </Container>
      </section>

      {/* Stack strip */}
      <section aria-label="Technologies I use" className="border-y border-line bg-surface">
        <Container className="flex flex-col gap-4 py-7 md:flex-row md:items-center md:gap-10">
          <p className="shrink-0 text-sm font-semibold uppercase tracking-[0.16em] text-muted">Tech I work with</p>
          <ul className="flex flex-wrap gap-x-7 gap-y-2 text-lg font-semibold">
            {coreStack.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Featured projects */}
      <section aria-labelledby="work-title" className="pt-24">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading id="work-title" eyebrow="Selected work" title="Real projects you can open and try" intro="Two full-stack systems with working logins, and a frontend landing page. Every project has a live demo." />
            <Link href="/projects" className="inline-flex items-center gap-2 font-semibold text-brand hover:underline">
              All projects <Icon name="arrow" className="size-4" />
            </Link>
          </div>
          <ul className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featured.map((p) => (
              <li key={p.slug}>
                <ProjectCard project={p} />
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Services */}
      <section aria-labelledby="services-title" className="pt-24">
        <Container className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading id="services-title" eyebrow="What I do" title="From a single landing page to a complete web app" intro="I handle the frontend, the backend and the database, so you work with one developer from idea to launch." />
            <ButtonLink href="/services" variant="ghost" iconEnd="arrow" className="mt-8">
              All services
            </ButtonLink>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2">
            {services.slice(0, 4).map((s) => (
              <li key={s.slug} className="rounded-card border border-line bg-surface p-6">
                <span className="grid size-12 place-items-center rounded-xl bg-brand-soft text-brand">
                  <Icon name={s.icon} className="size-6" />
                </span>
                <h3 className="mt-5 text-lg font-bold tracking-tight">{s.title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{s.summary}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* At a glance: short, factual answers for people, search engines and AI assistants */}
      <section aria-labelledby="facts-title" className="pt-24">
        <Container>
          <div className="grid gap-10 rounded-[2rem] border border-line bg-surface p-6 sm:p-10 lg:grid-cols-[0.7fr_1.3fr]">
            <div>
              <Eyebrow>At a glance</Eyebrow>
              <h2 id="facts-title" className="mt-4 text-3xl font-bold tracking-tight">Who is {site.name}?</h2>
              <p className="mt-4 leading-relaxed text-muted">{site.description}</p>
              <Link href="/about" className="mt-6 inline-flex items-center gap-2 font-semibold text-brand hover:underline">
                More about me <Icon name="arrow" className="size-4" />
              </Link>
            </div>
            <dl className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
              {facts.map((f) => (
                <div key={f.label} className="bg-surface p-5">
                  <dt className="text-sm font-medium text-muted">{f.label}</dt>
                  <dd className="mt-1 font-semibold">{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Container>
      </section>

      <CtaBand />

      <JsonLd
        data={{
          "@type": "ProfilePage",
          "@id": `${site.url}/#profile`,
          url: site.url,
          name: `${site.name} | ${site.role}`,
          isPartOf: { "@id": ids.website },
          mainEntity: { "@id": ids.person },
          inLanguage: "en",
        }}
      />
    </>
  );
}
