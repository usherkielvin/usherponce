import { Download, Mail } from "lucide-react";
import { nav, site } from "@/content/site";

export function Sidebar() {
  const resumeHref =
    site.resumeHref ??
    `mailto:${site.email}?subject=${encodeURIComponent("Résumé Request")}`;
  const isDirectResume = Boolean(site.resumeHref);

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:border focus:border-line focus:bg-background focus:px-3 focus:py-2 focus:font-mono focus:text-xs focus:text-white"
      >
        Skip to content
      </a>

      {/* Mobile top bar */}
      <header className="lg:hidden sticky top-0 z-20 border-b border-line bg-background/90 backdrop-blur">
        <div className="flex items-center justify-between gap-4 px-4 py-3">
          <a href="#top" className="shrink-0 font-mono text-xs sm:text-sm text-white">
            {site.shortName}
          </a>
          <nav
            aria-label="Primary"
            className="flex items-center gap-3.5 overflow-x-auto font-mono text-[11px] sm:text-xs text-muted [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="whitespace-nowrap hover:text-white transition-colors"
              >
                {item.label}
              </a>
            ))}
            <a
              href={resumeHref}
              download={isDirectResume ? true : undefined}
              className="whitespace-nowrap text-neutral-300 hover:text-white transition-colors"
            >
              Résumé
            </a>
          </nav>
        </div>
      </header>

      {/* Desktop sidebar */}
      <aside className="hidden lg:flex fixed inset-y-0 left-0 z-20 w-60 flex-col border-r border-line bg-background px-7 py-8">
        <a href="#top" className="font-mono text-sm text-white">
          {site.name}
        </a>
        <p className="mt-1 font-mono text-[11px] uppercase tracking-wider text-faint">
          {site.role}
        </p>

        <nav
          aria-label="Primary"
          className="mt-10 flex flex-col gap-3 border-t border-line pt-6 font-mono text-[13px] text-muted"
        >
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="hover:text-white transition-colors"
            >
              {item.label}
            </a>
          ))}
          <a
            href={resumeHref}
            download={isDirectResume ? true : undefined}
            className="inline-flex items-center gap-2 text-neutral-300 hover:text-white transition-colors"
          >
            <span>Résumé</span>
            {isDirectResume ? (
              <Download className="h-3 w-3 shrink-0" aria-hidden />
            ) : (
              <span aria-hidden>↗</span>
            )}
          </a>
        </nav>

        <ul className="mt-8 flex flex-col gap-2 border-t border-line pt-6 font-mono text-xs text-muted">
          {site.links
            .filter((link) => link.href.startsWith("http"))
            .map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  {link.label} <span aria-hidden>↗</span>
                </a>
              </li>
            ))}
        </ul>

        <div className="mt-auto border-t border-line pt-6">
          <p className="text-xs leading-relaxed text-muted">
            For work, projects &amp; everything else, reach me at
          </p>
          <a
            href={`mailto:${site.email}`}
            className="mt-3 inline-flex items-center gap-2 font-mono text-xs text-white hover:text-muted transition-colors"
          >
            <Mail className="h-3.5 w-3.5 shrink-0" aria-hidden />
            {site.email}
          </a>
        </div>
      </aside>
    </>
  );
}
