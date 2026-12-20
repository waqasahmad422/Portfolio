import Image from "next/image";
import { CtaBand } from "@/components/cta-band";
import { Icon } from "@/components/icon";
import { JsonLd } from "@/components/json-ld";
import { PageHeader } from "@/components/page-header";
import { Timeline } from "@/components/timeline";
import { ButtonLink, Chips, Container, SectionHeading } from "@/components/ui";
import { certifications, educationTimeline, site, skillGroups } from "@/data/site";
import { breadcrumbSchema, ids, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "About",
  description:
    "About Waqas Ahmad Shah: full-stack web developer from Peshawar, Pakistan with a BS in Computer Science, NAVTTC Advanced Web Development certification, and MERN and PHP skills.",
  path: "/about",
});

export default function AboutPage() {
  const details = [
    { label: "Degree", value: "BS Computer Science" },
    { label: "Freelance", value: "Available" },
    { label: "City", value: `${site.location.city}, ${site.location.country}` },
    { label: "Email", value: site.email, href: `mailto:${site.email}` },
  ];

  return (
    <>
      <PageHeader
        eyebrow="About me"
        title="A full-stack developer who likes solving real problems with code"
        intro={`I'm ${site.name}, a ${site.role.toLowerCase()} from ${site.location.city}, ${site.location.country}. I build responsive websites and web applications with React, Node.js, Express and MongoDB, and with PHP and MySQL.`}
      />

      <Container className="grid gap-12 pt-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div className="relative mx-auto w-full max-w-sm lg:max-w-none">
          <Image
            src={site.portrait}
            alt={`Portrait of ${site.name}`}
            width={800}
            height={1000}
            sizes="(min-width: 1024px) 400px, 384px"
            className="aspect-[4/5] w-full rounded-[2rem] object-cover"
          />
        </div>
        <div className="space-y-5 text-lg leading-relaxed text-muted">
          <p>
            I completed my <strong className="text-ink">BS in Computer Science at the University of Peshawar</strong> in 2025. I build
            full-stack projects such as a marble factory management system and an online examination system in PHP and MySQL, and
            responsive frontend sites for businesses and hotels.
          </p>
          <p>
            My <strong className="text-ink">Advanced Web Development certification from NAVTTC</strong> covered React.js, TypeScript, Firebase,
            Node.js, Express.js and MongoDB, so I work comfortably in both the MERN stack and the PHP stack. I&apos;m currently learning
            Laravel to build larger, well-structured PHP applications.
          </p>
          <p>
            Alongside development I design graphics in Photoshop, Illustrator and Canva, edit short videos in Premiere Pro, and work on SEO and
            online advertising, which helps me build websites that also look good and get found.
          </p>
          <dl className="grid gap-4 pt-4 text-base sm:grid-cols-2">
            {details.map((d) => (
              <div key={d.label} className="rounded-2xl border border-line bg-surface p-4">
                <dt className="text-sm text-muted">{d.label}</dt>
                <dd className="mt-1 font-semibold break-all text-ink">{d.href ? <a href={d.href} className="hover:text-brand">{d.value}</a> : d.value}</dd>
              </div>
            ))}
          </dl>
          <div className="flex flex-wrap gap-3 pt-2">
            <ButtonLink href="/contact" iconEnd="arrow">Hire me</ButtonLink>
            <ButtonLink href={site.cv} variant="ghost" icon="download" download="Waqas-Ahmad-Shah-CV.pdf">Download CV</ButtonLink>
          </div>
        </div>
      </Container>

      <section aria-labelledby="skills-title" className="pt-24">
        <Container>
          <SectionHeading id="skills-title" eyebrow="Skills" title="Tools and technologies" intro="Grouped by where they fit in a project." />
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {skillGroups.map((g) => (
              <div key={g.title} className="rounded-card border border-line bg-surface p-6">
                <h3 className="text-lg font-bold tracking-tight">{g.title}</h3>
                <Chips items={g.items} label={g.title} className="mt-4" />
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section aria-labelledby="journey-title" className="pt-24">
        <Container>
          <SectionHeading id="journey-title" eyebrow="Journey" title="Education and certifications" />
          <div className="mt-12 grid gap-14 lg:grid-cols-2">
            <div>
              <h3 className="mb-8 flex items-center gap-3 text-xl font-bold"><Icon name="grad" className="size-6 text-brand" /> Education</h3>
              <Timeline items={educationTimeline} />
            </div>
            <div>
              <h3 className="mb-8 flex items-center gap-3 text-xl font-bold"><Icon name="award" className="size-6 text-brand" /> Certifications</h3>
              <Timeline items={certifications} />
            </div>
          </div>
        </Container>
      </section>

      <CtaBand title="Let's build something together" />

      <JsonLd
        data={[
          breadcrumbSchema([{ name: "About", path: "/about" }]),
          { "@type": "AboutPage", url: `${site.url}/about`, name: `About ${site.name}`, mainEntity: { "@id": ids.person }, isPartOf: { "@id": ids.website } },
        ]}
      />
    </>
  );
}
