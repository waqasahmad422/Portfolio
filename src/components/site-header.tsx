"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav, site } from "@/data/site";
import { Icon } from "./icon";
import { ThemeToggle } from "./theme-toggle";

const isActive = (pathname: string, href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  // Close the mobile menu after navigating, and on Escape.
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-canvas/85 backdrop-blur-md">
      <div className="mx-auto flex h-18 w-full max-w-page items-center justify-between gap-4 px-5 sm:px-8">
        <Link href="/" className="flex items-center gap-3 rounded-full" aria-label={`${site.name}, home`}>
          <Image src={site.logo} alt="" width={40} height={40} className="size-10 rounded-full" priority />
          <span className="leading-tight">
            <span className="block text-[0.95rem] font-bold tracking-tight">{site.name}</span>
            <span className="block text-xs text-muted">{site.role}</span>
          </span>
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {nav.map((item) => {
              const active = isActive(pathname, item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`rounded-full px-4 py-2 text-[0.95rem] font-medium transition-colors ${
                      active ? "bg-brand-soft text-brand" : "text-muted hover:text-ink"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Link
            href="/contact"
            className="hidden min-h-11 items-center rounded-full bg-brand px-5 text-[0.95rem] font-semibold text-on-brand transition-colors hover:bg-brand-strong sm:inline-flex"
          >
            Hire me
          </Link>
          <button
            type="button"
            className="grid size-11 place-items-center rounded-full border border-line bg-surface lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
          >
            <Icon name={open ? "close" : "menu"} />
          </button>
        </div>
      </div>

      <nav
        id="mobile-nav"
        aria-label="Mobile"
        hidden={!open}
        className="border-t border-line bg-canvas lg:hidden"
      >
        <ul className="mx-auto flex max-w-page flex-col px-5 py-3 sm:px-8">
          {nav.map((item) => {
            const active = isActive(pathname, item.href);
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  aria-current={active ? "page" : undefined}
                  className={`flex min-h-12 items-center justify-between border-b border-line text-lg font-medium last:border-0 ${
                    active ? "text-brand" : "text-ink"
                  }`}
                >
                  {item.label}
                  <Icon name="arrow" className="size-4 opacity-60" />
                </Link>
              </li>
            );
          })}
          <li className="pt-4 pb-2 sm:hidden">
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="flex min-h-12 items-center justify-center rounded-full bg-brand font-semibold text-on-brand"
            >
              Hire me
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}
