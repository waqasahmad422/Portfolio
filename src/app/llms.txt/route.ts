import { certifications, educationTimeline, faqs, projects, services, site, skillGroups } from "@/data/site";

// /llms.txt: a plain-text summary for AI assistants and answer engines (https://llmstxt.org).
export const dynamic = "force-static";

export function GET() {
  const u = (p: string) => `${site.url}${p}`;
  const body = `# ${site.name}

> ${site.description}

${site.name} is available for freelance work. Contact: ${site.email}, WhatsApp ${site.phoneDisplay}. Based in ${site.location.city}, ${site.location.country}.

## Pages

- [Home](${u("/")}): overview, featured projects and quick facts
- [About](${u("/about")}): background, skills, education and certifications
- [Services](${u("/services")}): web development services, process and FAQ
- [Projects](${u("/projects")}): all projects with live demos
- [Contact](${u("/contact")}): contact form, WhatsApp, email and phone

## Projects

${projects.map((p) => `- [${p.title}](${u(`/projects/${p.slug}`)}): ${p.summary} Tech: ${p.tech.join(", ")}. Live demo: ${p.live}`).join("\n")}

## Services

${services.map((s) => `- ${s.title}: ${s.summary}`).join("\n")}

## Skills

${skillGroups.map((g) => `- ${g.title}: ${g.items.join(", ")}`).join("\n")}

## Education and certifications

${[...educationTimeline, ...certifications].map((t) => `- ${t.title}, ${t.place} (${t.date})`).join("\n")}

## FAQ

${faqs.map((f) => `### ${f.q}\n${f.a}`).join("\n\n")}

## Profiles

- GitHub: ${site.social.github}
- LinkedIn: ${site.social.linkedin}
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
