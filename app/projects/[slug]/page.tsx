import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects, research, site } from "@/content/site";

const entries = [...projects, research];

export function generateStaticParams() {
  return entries.map(({ slug }) => ({ slug }));
}

function getEntry(slug: string) {
  const entry = entries.find((item) => item.slug === slug);
  if (!entry) notFound();
  return entry;
}

export async function generateMetadata({
  params,
}: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const { name, summary } = getEntry(slug);
  const url = `/projects/${slug}`;

  return {
    title: name,
    description: summary,
    alternates: { canonical: url },
    openGraph: { title: name, description: summary, url, siteName: site.name },
  };
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const { name, status, overview, details, tools } = getEntry(slug);
  const isResearch = slug === research.slug;

  return (
    <main id="main-content" className="shell" tabIndex={-1}>
      <article className="detail-page">
        <Link className="back-link" href={isResearch ? "/#research" : "/#work"}>
          <span aria-hidden>←</span> {isResearch ? "Research" : "Selected work"}
        </Link>
        <header>
          <h1>{name}</h1>
          <p className="project-status">{status}</p>
          <p className="detail-overview">{overview}</p>
        </header>
        <section className="detail-section">
          <h2>{details.heading}</h2>
          <ul>
            {details.items.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </section>
        {tools && (
          <section className="detail-section">
            <h2>Tools</h2>
            <p>{tools.join(", ")}</p>
          </section>
        )}
      </article>
    </main>
  );
}
