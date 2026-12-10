import type { ReactNode } from "react";

type SectionProps = {
  id: string;
  index: string;
  title: string;
  note?: string;
  children: ReactNode;
};

// Wide two-column band: sticky label on the left, content on the right.
export function Section({ id, index, title, note, children }: SectionProps) {
  return (
    <section
      id={id}
      className="grid gap-8 border-t border-line py-14 lg:grid-cols-12 lg:gap-10 lg:py-24"
    >
      <div className="lg:col-span-3">
        <div className="lg:sticky lg:top-24">
          <p className="font-mono text-xs text-faint">{index}</p>
          <h2 className="mt-2 text-2xl font-medium tracking-tight text-white">
            {title}
          </h2>
          {note && (
            <p className="mt-3 max-w-[16rem] text-sm leading-relaxed text-muted">
              {note}
            </p>
          )}
        </div>
      </div>
      <div className="lg:col-span-9">{children}</div>
    </section>
  );
}

type RowProps = {
  period: string;
  title: string;
  org: string;
  orgHref?: string;
  summary?: string;
  highlights?: string[];
};

export function TimelineRow({
  period,
  title,
  org,
  orgHref,
  summary,
  highlights,
}: RowProps) {
  return (
    <li className="border-b border-line py-8 first:pt-0 last:border-b-0 last:pb-0">
      <div className="grid gap-1 sm:grid-cols-[1fr_auto] sm:items-baseline sm:gap-8">
        <div>
          <h3 className="text-lg font-medium text-white">{title}</h3>
          <p className="mt-1 text-[15px] text-muted">
            {orgHref ? (
              <a
                href={orgHref}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                {org} <span aria-hidden>↗</span>
              </a>
            ) : (
              org
            )}
          </p>
        </div>
        <p className="font-mono text-xs text-faint">{period}</p>
      </div>

      {summary && (
        <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-neutral-300">
          {summary}
        </p>
      )}

      {highlights && highlights.length > 0 && (
        <ul className="mt-4 grid gap-2 sm:grid-cols-2">
          {highlights.map((item) => (
            <li
              key={item}
              className="flex items-start gap-2.5 text-sm leading-relaxed text-muted"
            >
              <span
                aria-hidden
                className="mt-2 h-1 w-1 shrink-0 rounded-full bg-neutral-600"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      )}
    </li>
  );
}
