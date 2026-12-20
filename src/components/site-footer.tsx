import Link from "next/link";
import { nav, site } from "@/data/site";
import { Icon } from "./icon";
import { Container } from "./ui";

export function SiteFooter() {
  return (
    <footer className="mt-24 bg-night text-on-night">
      <Container className="grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="text-xl font-bold tracking-tight">{site.name}</p>
          <p className="mt-3 max-w-sm leading-relaxed text-on-night/75">
            {site.role} in {site.location.city}, {site.location.country}. Websites and web apps with MERN and PHP.
          </p>
          <div className="mt-6 flex gap-3">
            {[
              { href: site.social.github, label: "GitHub", icon: "github" as const },
              { href: site.social.linkedin, label: "LinkedIn", icon: "linkedin" as const },
              { href: `https://wa.me/${site.whatsapp}`, label: "WhatsApp", icon: "whatsapp" as const },
            ].map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${s.label} (opens in a new tab)`}
                className="grid size-11 place-items-center rounded-full border border-on-night/20 transition-colors hover:border-night-accent hover:text-night-accent"
              >
                <Icon name={s.icon} className="size-[1.1rem]" />
              </a>
            ))}
          </div>
        </div>
        <nav aria-label="Footer">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-on-night/60">Pages</p>
          <ul className="mt-4 space-y-2">
            {nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="text-on-night/85 hover:text-night-accent">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-on-night/60">Contact</p>
          <ul className="mt-4 space-y-2 text-on-night/85">
            <li><a href={`mailto:${site.email}`} className="break-all hover:text-night-accent">{site.email}</a></li>
            <li><a href={`tel:${site.phone}`} className="hover:text-night-accent">{site.phoneDisplay}</a></li>
            <li>{site.location.city}, {site.location.country}</li>
          </ul>
        </div>
      </Container>
      <div className="border-t border-on-night/10">
        <Container className="flex flex-col gap-2 py-6 text-sm text-on-night/60 sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} {site.name}. Designed and built by me.</p>
          <p>Built with Next.js, React and Tailwind CSS.</p>
        </Container>
      </div>
    </footer>
  );
}
