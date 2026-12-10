import Image from "next/image";
import { Download } from "lucide-react";
import { Section, TimelineRow } from "@/components/Section";
import { Sidebar } from "@/components/Sidebar";
import {
  education,
  experience,
  highlights,
  projects,
  research,
  site,
  stackGroups,
} from "@/content/site";

export default function Home() {
  const [firstNames, lastName] = [
    site.name.split(" ").slice(0, -1).join(" "),
    site.name.split(" ").slice(-1)[0],
  ];
  const resumeHref =
    site.resumeHref ??
    `mailto:${site.email}?subject=${encodeURIComponent("Résumé Request")}`;
  const isDirectResume = Boolean(site.resumeHref);

  return (
    <div id="top" className="overflow-x-clip">
      <Sidebar />

      <main
        id="main-content"
        className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:pl-[calc(15rem+3rem)] lg:pr-12 xl:pr-16"
      >
        {/* Hero */}
        <header className="hero-grid relative isolate pt-10 pb-12 sm:pt-16 sm:pb-16 lg:grid lg:grid-cols-12 lg:items-center lg:gap-10 lg:pt-28 lg:pb-20">
          <div className="relative z-10 lg:col-span-7">
            {/* Compact avatar + identity row on mobile/tablet */}
            <div className="flex items-center gap-4 lg:block">
              <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full border border-line bg-background sm:h-20 sm:w-20 lg:hidden">
                <Image
                  src="/usher-graded.webp"
                  alt={`Portrait of ${site.name}`}
                  fill
                  priority
                  sizes="80px"
                  className="object-cover object-[50%_18%]"
                />
              </div>
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted sm:text-xs sm:tracking-[0.2em]">
                {site.role} <span className="text-faint">/</span>{" "}
                {site.location}
              </p>
            </div>

            <h1 className="mt-6 text-[clamp(2.5rem,11vw,4.5rem)] font-semibold leading-[0.94] tracking-[-0.045em] text-white lg:text-[clamp(3.5rem,5.5vw,6.25rem)]">
              {firstNames}
              <br />
              <span className="text-outline">{lastName}</span>
              <span className="text-white">.</span>
            </h1>

            <div className="mt-7 max-w-lg space-y-4 text-base leading-relaxed text-neutral-300 sm:mt-9 sm:text-lg">
              {site.bio.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 sm:mt-8">
              <ul className="flex flex-wrap gap-x-5 gap-y-2 font-mono text-xs text-muted sm:gap-x-6">
                {site.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      target={
                        link.href.startsWith("http") ? "_blank" : undefined
                      }
                      rel="noopener noreferrer"
                      className="hover:text-white transition-colors"
                    >
                      {link.label} <span aria-hidden>↗</span>
                    </a>
                  </li>
                ))}
              </ul>

              <a
                href={resumeHref}
                download={isDirectResume ? true : undefined}
                className="inline-flex items-center gap-2 border border-line px-3 py-1.5 font-mono text-xs text-neutral-200 transition-colors hover:border-neutral-600 hover:text-white"
              >
                {isDirectResume ? (
                  <>
                    <Download className="h-3 w-3 shrink-0" aria-hidden />
                    <span>download résumé</span>
                  </>
                ) : (
                  <>
                    <span>résumé on request</span>
                    <span aria-hidden>↗</span>
                  </>
                )}
              </a>
            </div>
          </div>

          {/* Desktop portrait: dedicated column, studio black melts into page */}
          <div className="portrait-mask relative hidden aspect-[4/5] w-full max-w-[440px] lg:col-span-5 lg:ml-auto lg:block">
            <Image
              src="/usher-graded.webp"
              alt={`Portrait of ${site.name}`}
              fill
              priority
              sizes="(min-width: 1024px) 440px, 80px"
              className="object-cover object-[50%_18%]"
            />
          </div>
        </header>

        {/* Highlights */}
        <ul className="grid border-t border-line sm:grid-cols-3">
          {highlights.map((item, i) => (
            <li
              key={item.title}
              className={`py-6 sm:px-6 sm:first:pl-0 ${
                i > 0 ? "border-t border-line sm:border-t-0 sm:border-l" : ""
              }`}
            >
              <p className="font-mono text-[10px] uppercase tracking-wider text-faint">
                {item.caption}
              </p>
              <p className="mt-2 text-lg font-medium text-white">
                {item.title}
              </p>
            </li>
          ))}
        </ul>

        {/* 01 — Selected Work */}
        <Section
          id="work"
          index="01"
          title="Selected work"
          note="Selected commercial systems, internal platforms, and software products I've worked on."
        >
          <ul className="grid gap-px border border-line bg-line md:grid-cols-2">
            {projects.map((project, i) => (
              <li
                key={project.name}
                className="group flex flex-col bg-background p-6 transition-colors hover:bg-[#0e0e11] sm:p-8"
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="font-mono text-5xl font-light text-neutral-800 transition-colors group-hover:text-neutral-500">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div className="flex flex-col items-end gap-1.5 text-right">
                    <span className="border border-line px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-neutral-300">
                      {project.status}
                    </span>
                    <span className="font-mono text-[11px] text-faint">
                      {project.period}
                    </span>
                  </div>
                </div>

                <h3 className="mt-12 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                  {project.href ? (
                    <a
                      href={project.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:underline underline-offset-4"
                    >
                      {project.name}
                    </a>
                  ) : (
                    project.name
                  )}
                </h3>

                <p className="mt-2 font-mono text-[10px] uppercase tracking-wider text-faint">
                  {project.category}
                </p>

                <p className="mt-5 text-[15px] leading-relaxed text-muted">
                  {project.summary}
                </p>

                {project.planned && (
                  <p className="mt-4 border-l border-line pl-3 text-xs leading-relaxed text-neutral-400">
                    {project.planned}
                  </p>
                )}

                {project.tags && project.tags.length > 0 && (
                  <ul className="mt-auto flex flex-wrap gap-1.5 pt-8">
                    {project.tags.map((tag) => (
                      <li
                        key={tag}
                        className="border border-line px-2 py-1 font-mono text-[10px] text-muted"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </Section>

        {/* 02 — Experience */}
        <Section
          id="experience"
          index="02"
          title="Experience"
          note="Commercial client delivery and internal operational engineering."
        >
          <ul>
            {experience.map((row) => (
              <TimelineRow key={row.org} {...row} />
            ))}
          </ul>
        </Section>

        {/* 03 — Research & Development */}
        <Section
          id="research"
          index="03"
          title="Research & development"
          note="Undergraduate capstone research, separate from commercial and internal systems."
        >
          <div className="border border-line bg-background">
            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="font-mono text-xs uppercase tracking-[0.35em] text-white">
                  {research.displayName}
                </p>
                <span className="border border-line px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-neutral-300">
                  Academic Research · Proposed
                </span>
              </div>

              <p className="mt-3 font-mono text-[11px] text-faint">
                {research.acronym}
              </p>

              <h3 className="mt-6 text-xl font-semibold leading-snug tracking-tight text-white sm:text-2xl">
                {research.officialTitle}
              </h3>

              <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-muted">
                {research.description}
              </p>
            </div>

            <dl className="grid gap-px border-t border-line bg-line sm:grid-cols-3">
              {[
                ["Status", research.status],
                ["Role", research.role],
                ["Institution", research.institution],
              ].map(([label, value]) => (
                <div key={label} className="bg-background p-5 sm:p-6">
                  <dt className="font-mono text-[10px] uppercase tracking-wider text-faint">
                    {label}
                  </dt>
                  <dd className="mt-2 text-sm leading-relaxed text-neutral-200">
                    {value}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="border-t border-line p-6 sm:p-8">
              <h4 className="font-mono text-[10px] uppercase tracking-wider text-faint">
                Proposed research capabilities
              </h4>
              <ul className="mt-5 grid gap-px border border-line bg-line sm:grid-cols-2">
                {research.proposedCapabilities.map((cap, i) => (
                  <li key={cap.name} className="bg-background p-5">
                    <div className="flex items-baseline gap-2.5">
                      <span className="font-mono text-[10px] text-faint">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <p className="text-sm font-medium text-white">
                        {cap.name}
                      </p>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {cap.detail}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Section>

        {/* 04 — Education */}
        <Section
          id="education"
          index="04"
          title="Education"
          note="Formal training behind the systems I build."
        >
          <div className="grid gap-px border border-line bg-line md:grid-cols-5">
            <div className="flex flex-col bg-background p-6 sm:p-8 md:col-span-3">
              <div className="flex items-center justify-between gap-4">
                <span className="border border-line px-2 py-1 font-mono text-[10px] uppercase tracking-wider text-muted">
                  {education.code}
                </span>
                <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-faint">
                  <span
                    aria-hidden
                    className="h-1.5 w-1.5 rounded-full bg-emerald-500"
                  />
                  {education.status}
                </span>
              </div>
              <h3 className="mt-12 text-2xl font-semibold leading-tight tracking-tight text-white sm:text-3xl">
                {education.degree}
              </h3>
              <p className="mt-3 text-lg text-neutral-300">{education.major}</p>
              <ul className="mt-auto flex flex-wrap gap-1.5 pt-10">
                {education.focus.map((item) => (
                  <li
                    key={item}
                    className="border border-line px-2 py-1 font-mono text-[10px] text-muted"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <dl className="grid grid-cols-1 gap-px bg-line sm:grid-cols-2 md:col-span-2 md:grid-cols-1">
              {[
                ["School", education.school],
                ["Period", education.period],
              ].map(([label, value]) => (
                <div key={label} className="bg-background p-6 sm:p-8">
                  <dt className="font-mono text-[10px] uppercase tracking-wider text-faint">
                    {label}
                  </dt>
                  <dd className="mt-2 text-lg font-medium text-white">
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </Section>

        {/* 05 — Technical Stack */}
        <Section
          id="stack"
          index="05"
          title="Technical stack"
          note="Grouped by capability across web, mobile, and infrastructure."
        >
          <ul className="grid gap-px border border-line bg-line sm:grid-cols-2 xl:grid-cols-3">
            {stackGroups.map((category, i) => (
              <li
                key={category.group}
                className="flex flex-col bg-background p-6 transition-colors hover:bg-[#0e0e11]"
              >
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="font-mono text-xs uppercase tracking-wider text-white">
                    {category.group}
                  </h3>
                  <span className="font-mono text-[10px] text-faint">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <ul className="mt-5 flex flex-wrap gap-1.5">
                  {category.items.map((item) => (
                    <li
                      key={item}
                      className="border border-line px-2.5 py-1 font-mono text-xs text-neutral-300"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </Section>

        {/* Contact */}
        <section
          id="contact"
          className="border-t border-line py-20 [container-type:inline-size] lg:py-32"
        >
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
            {site.contact.heading}
          </p>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-neutral-300">
            {site.contact.copy}
          </p>
          <a
            href={`mailto:${site.email}`}
            className="group mt-6 flex items-baseline gap-[0.3em] whitespace-nowrap text-[7.6cqw] font-semibold leading-none tracking-[-0.04em] text-white transition-colors hover:text-muted"
          >
            {site.email}
            <span
              aria-hidden
              className="text-[0.6em] font-light text-faint transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
            >
              ↗
            </span>
          </a>
        </section>

        <footer className="flex flex-wrap items-center justify-between gap-4 border-t border-line py-6 font-mono text-xs text-faint">
          <span>
            © {site.year} {site.name} · Designed &amp; developed by me.
          </span>
          <div className="flex flex-wrap items-center gap-5">
            <a
              href={site.company.href}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              {site.company.name} <span aria-hidden>↗</span>
            </a>
            <a href="#top" className="hover:text-white transition-colors">
              back to top <span aria-hidden>↑</span>
            </a>
          </div>
        </footer>
      </main>
    </div>
  );
}
