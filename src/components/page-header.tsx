import type { ReactNode } from "react";
import { Container, Eyebrow } from "./ui";

/** Top of inner pages: the page's single h1 and an answer-first summary. */
export function PageHeader({ eyebrow, title, intro, children }: { eyebrow: string; title: ReactNode; intro: ReactNode; children?: ReactNode }) {
  return (
    <Container className="pt-14 pb-4 md:pt-20">
      <div className="max-w-3xl motion-safe:animate-rise">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1 className="mt-5 text-4xl font-bold tracking-tight text-balance sm:text-5xl">{title}</h1>
        <p className="mt-5 text-lg leading-relaxed text-muted text-pretty sm:text-xl">{intro}</p>
        {children}
      </div>
    </Container>
  );
}
