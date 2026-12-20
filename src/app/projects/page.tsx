import { CtaBand } from "@/components/cta-band";
import { JsonLd } from "@/components/json-ld";
import { PageHeader } from "@/components/page-header";
import { ProjectCard } from "@/components/project-card";
import { ProjectGrid } from "@/components/project-grid";
import { Container } from "@/components/ui";
import { projects } from "@/data/site";
import { breadcrumbSchema, pageMetadata, projectListSchema } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Projects",
  description:
    "Projects by Waqas Ahmad Shah with live demos: a Marble Factory Management System and an Online Examination System in PHP and MySQL, plus responsive frontend websites.",
  path: "/projects",
});

export default function ProjectsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Portfolio"
        title="Projects with live demos"
        intro="Full-stack systems with real logins and frontend websites. Open any project for details, the tech used and a link to try it."
      />
      <Container className="pt-10">
        <h2 className="sr-only">All projects</h2>
        <ProjectGrid projects={projects} cards={projects.map((p) => <ProjectCard key={p.slug} project={p} />)} />
      </Container>
      <CtaBand title="Want something like this for your business?" />
      <JsonLd data={[breadcrumbSchema([{ name: "Projects", path: "/projects" }]), projectListSchema()]} />
    </>
  );
}
