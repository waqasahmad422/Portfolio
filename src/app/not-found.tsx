import { ButtonLink, Container, Eyebrow } from "@/components/ui";

export default function NotFound() {
  return (
    <Container className="py-28 text-center">
      <Eyebrow className="justify-center">Error 404</Eyebrow>
      <h1 className="mt-5 text-4xl font-bold tracking-tight sm:text-5xl">This page doesn&apos;t exist</h1>
      <p className="mx-auto mt-5 max-w-md text-lg text-muted">The link may be old or mistyped. Here are some places to go instead.</p>
      <div className="mt-9 flex flex-wrap justify-center gap-3">
        <ButtonLink href="/">Go home</ButtonLink>
        <ButtonLink href="/projects" variant="ghost">See projects</ButtonLink>
      </div>
    </Container>
  );
}
