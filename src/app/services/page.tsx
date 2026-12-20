import { CtaBand } from "@/components/cta-band";
import { Faq } from "@/components/faq";
import { Icon } from "@/components/icon";
import { JsonLd } from "@/components/json-ld";
import { PageHeader } from "@/components/page-header";
import { Container, SectionHeading } from "@/components/ui";
import { faqs, process, services, site } from "@/data/site";
import { breadcrumbSchema, faqSchema, ids, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Web Development Services",
  description:
    "Full-stack web apps (MERN and PHP), React frontend development, responsive business websites, design to code, SEO and website support by Waqas Ahmad Shah.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Services"
        title="Web development services for businesses and startups"
        intro="I build full-stack web applications, responsive websites and React frontends, and I make them fast and easy to find on Google and in AI assistants."
      />

      <Container className="pt-12">
        <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <li key={s.slug} id={s.slug} className="flex flex-col rounded-card border border-line bg-surface p-7 transition-colors hover:border-brand/60">
              <span className="grid size-12 place-items-center rounded-xl bg-brand-soft text-brand">
                <Icon name={s.icon} className="size-6" />
              </span>
              <h2 className="mt-6 text-xl font-bold tracking-tight">{s.title}</h2>
              <p className="mt-2 leading-relaxed text-muted">{s.summary}</p>
              <ul className="mt-5 space-y-2 border-t border-line pt-5 text-[0.95rem]">
                {s.includes.map((i) => (
                  <li key={i} className="flex gap-2.5">
                    <Icon name="check" className="mt-0.5 size-4 shrink-0 text-brand" />
                    {i}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </Container>

      <section aria-labelledby="process-title" className="pt-24">
        <Container>
          <SectionHeading id="process-title" eyebrow="How it works" title="Working together, step by step" />
          <ol className="mt-12 grid gap-px overflow-hidden rounded-card border border-line bg-line md:grid-cols-2 lg:grid-cols-4">
            {process.map((p, i) => (
              <li key={p.title} className="bg-surface p-7">
                <span className="text-sm font-bold text-brand">Step {String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-3 text-lg font-bold tracking-tight">{p.title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{p.text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section aria-labelledby="faq-title" className="pt-24">
        <Container className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr]">
          <SectionHeading id="faq-title" eyebrow="FAQ" title="Common questions" intro="Short answers about what I do and how to work with me." />
          <Faq items={faqs} />
        </Container>
      </section>

      <CtaBand />

      <JsonLd
        data={[
          breadcrumbSchema([{ name: "Services", path: "/services" }]),
          faqSchema(),
          {
            "@type": "ProfessionalService",
            "@id": `${site.url}/services#service`,
            name: `${site.name}, Web Development`,
            url: `${site.url}/services`,
            image: `${site.url}${site.ogImage}`,
            telephone: site.phone,
            email: site.email,
            founder: { "@id": ids.person },
            address: { "@type": "PostalAddress", addressLocality: site.location.city, addressCountry: site.location.countryCode },
            areaServed: "Worldwide",
            hasOfferCatalog: {
              "@type": "OfferCatalog",
              name: "Web development services",
              itemListElement: services.map((s) => ({
                "@type": "Offer",
                itemOffered: { "@type": "Service", name: s.title, description: s.summary, provider: { "@id": ids.person } },
              })),
            },
          },
        ]}
      />
    </>
  );
}
