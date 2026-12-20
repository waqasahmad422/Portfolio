import { ContactForm } from "@/components/contact-form";
import { Faq } from "@/components/faq";
import type { ReactNode } from "react";
import { Icon, type IconKey } from "@/components/icon";
import { JsonLd } from "@/components/json-ld";
import { PageHeader } from "@/components/page-header";
import { Container } from "@/components/ui";
import { faqs, site } from "@/data/site";
import { breadcrumbSchema, ids, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Contact",
  description:
    "Contact Waqas Ahmad Shah, full-stack web developer in Peshawar, Pakistan. Send a message, chat on WhatsApp (+92 320 9955837) or email to start your website or web app project.",
  path: "/contact",
});

const channels: { icon: IconKey; label: string; value: ReactNode; href?: string; external?: boolean }[] = [
  { icon: "whatsapp", label: "WhatsApp", value: site.phoneDisplay, href: `https://wa.me/${site.whatsapp}`, external: true },
  { icon: "mail", label: "Email", value: <>{site.email.split("@")[0]}<wbr />@{site.email.split("@")[1]}</>, href: `mailto:${site.email}` },
  { icon: "phone", label: "Phone", value: site.phoneDisplay, href: `tel:${site.phone}` },
  { icon: "pin", label: "Location", value: `${site.location.city}, ${site.location.country}` },
];

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Let's talk about your project"
        intro="Tell me what you're building. WhatsApp is the fastest way to reach me, or send the form and I'll reply by email."
      />

      <Container className="grid gap-10 pt-10 lg:grid-cols-[0.75fr_1.25fr]">
        <ul className="space-y-3">
          {channels.map((c) => {
            const body = (
              <>
                <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-brand-soft text-brand">
                  <Icon name={c.icon} className="size-5" />
                </span>
                <span className="min-w-0">
                  <span className="block text-sm text-muted">{c.label}</span>
                  <span className="block font-semibold">{c.value}</span>
                </span>
              </>
            );
            const cls = "flex items-center gap-4 rounded-2xl border border-line bg-surface p-4";
            return (
              <li key={c.label}>
                {c.href ? (
                  <a href={c.href} className={`${cls} transition-colors hover:border-brand`} {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                    {body}
                    {c.external && <span className="sr-only"> (opens in a new tab)</span>}
                  </a>
                ) : (
                  <div className={cls}>{body}</div>
                )}
              </li>
            );
          })}
          <li className="flex gap-3 pt-3">
            <a href={site.social.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub (opens in a new tab)" className="grid size-11 place-items-center rounded-full border border-line bg-surface hover:border-brand hover:text-brand">
              <Icon name="github" className="size-[1.1rem]" />
            </a>
            <a href={site.social.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn (opens in a new tab)" className="grid size-11 place-items-center rounded-full border border-line bg-surface hover:border-brand hover:text-brand">
              <Icon name="linkedin" className="size-[1.1rem]" />
            </a>
          </li>
        </ul>

        <section aria-labelledby="form-title" className="relative rounded-[1.5rem] border border-line bg-surface p-6 sm:p-9">
          <h2 id="form-title" className="text-2xl font-bold tracking-tight">Send me a message</h2>
          <p className="mt-2 mb-8 text-muted">All fields are required.</p>
          <ContactForm />
        </section>
      </Container>

      <section aria-labelledby="faq-title" className="pt-24">
        <Container className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr]">
          <h2 id="faq-title" className="text-3xl font-bold tracking-tight">Before you get in touch</h2>
          <Faq items={faqs.slice(3)} />
        </Container>
      </section>

      <JsonLd
        data={[
          breadcrumbSchema([{ name: "Contact", path: "/contact" }]),
          { "@type": "ContactPage", url: `${site.url}/contact`, name: `Contact ${site.name}`, mainEntity: { "@id": ids.person }, isPartOf: { "@id": ids.website } },
        ]}
      />
    </>
  );
}
