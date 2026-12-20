import { site } from "@/data/site";
import { ButtonLink, Container } from "./ui";

export function CtaBand({ title = "Have a website or web app in mind?", text }: { title?: string; text?: string }) {
  return (
    <section aria-labelledby="cta-title" className="mt-24">
      <Container>
        <div className="relative overflow-hidden rounded-[2rem] bg-night px-6 py-14 text-on-night sm:px-12 md:py-16">
          <div aria-hidden="true" className="absolute -top-24 -right-24 size-72 rounded-full border-[40px] border-night-accent/15" />
          <div className="relative max-w-2xl">
            <h2 id="cta-title" className="text-3xl font-bold tracking-tight text-balance sm:text-4xl">
              {title}
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-on-night/75">
              {text ?? "Tell me what you're building. I usually reply on WhatsApp or email with questions and a plan."}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/contact" variant="light" iconEnd="arrow">
                Start a project
              </ButtonLink>
              <ButtonLink
                href={`https://wa.me/${site.whatsapp}`}
                external
                icon="whatsapp"
                className="border border-on-night/25 bg-transparent text-on-night hover:border-night-accent hover:text-night-accent"
                variant="ghost"
              >
                Chat on WhatsApp
              </ButtonLink>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
