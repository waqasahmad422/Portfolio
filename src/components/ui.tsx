import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { Icon, type IconKey } from "./icon";

export function Container({ className = "", children }: { className?: string; children: ReactNode }) {
  return <div className={`mx-auto w-full max-w-page px-5 sm:px-8 ${className}`}>{children}</div>;
}

export function Eyebrow({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <p className={`flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.16em] text-brand ${className}`}>
      <span aria-hidden="true" className="h-px w-8 bg-brand" />
      {children}
    </p>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  id,
  as: Tag = "h2",
}: {
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  id?: string;
  as?: "h1" | "h2";
}) {
  return (
    <div className="max-w-2xl">
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <Tag id={id} className="mt-4 text-3xl font-bold tracking-tight text-balance sm:text-4xl">
        {title}
      </Tag>
      {intro && <p className="mt-4 text-lg leading-relaxed text-muted text-pretty">{intro}</p>}
    </div>
  );
}

const variants = {
  primary: "bg-brand text-on-brand hover:bg-brand-strong",
  ghost: "border border-line bg-surface text-ink hover:border-brand hover:text-brand",
  light: "bg-on-night text-night hover:bg-brand-soft",
} as const;

type ButtonProps = {
  href: string;
  variant?: keyof typeof variants;
  icon?: IconKey;
  iconEnd?: IconKey;
  external?: boolean;
  children: ReactNode;
  className?: string;
} & Omit<ComponentProps<"a">, "href">;

/** Link styled as a button. External links open in a new tab and say so to screen readers. */
export function ButtonLink({ href, variant = "primary", icon, iconEnd, external, children, className = "", ...rest }: ButtonProps) {
  const cls = `inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 text-[0.95rem] font-semibold transition-colors duration-200 ${variants[variant]} ${className}`;
  const inner = (
    <>
      {icon && <Icon name={icon} className="size-[1.1rem]" />}
      {children}
      {iconEnd && <Icon name={iconEnd} className="size-[1.1rem]" />}
      {external && <span className="sr-only"> (opens in a new tab)</span>}
    </>
  );
  if (external || href.startsWith("http") || href.endsWith(".pdf") || href.startsWith("mailto:") || href.startsWith("tel:")) {
    return (
      <a href={href} className={cls} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})} {...rest}>
        {inner}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );
}

export function Chips({ items, label, className = "" }: { items: readonly string[]; label?: string; className?: string }) {
  return (
    <ul className={`flex flex-wrap gap-2 ${className}`} aria-label={label}>
      {items.map((t) => (
        <li key={t} className="rounded-full border border-line bg-sunken px-3 py-1 text-sm font-medium text-ink">
          {t}
        </li>
      ))}
    </ul>
  );
}
