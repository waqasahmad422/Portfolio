import type { TimelineItem } from "@/data/site";

export function Timeline({ items }: { items: TimelineItem[] }) {
  return (
    <ol className="relative space-y-8 border-l border-line pl-7">
      {items.map((t) => (
        <li key={t.title} className="relative">
          <span aria-hidden="true" className="absolute top-1.5 -left-[2.03rem] size-3 rounded-full border-2 border-brand bg-canvas" />
          <p className="text-sm font-semibold text-brand">{t.date}</p>
          <h4 className="mt-1 text-lg font-bold tracking-tight">{t.title}</h4>
          <p className="text-[0.95rem] font-medium text-ink/80">{t.place}</p>
          <p className="mt-2 leading-relaxed text-muted">{t.text}</p>
        </li>
      ))}
    </ol>
  );
}
