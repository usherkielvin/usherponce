import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

export function ProjectLink({
  slug,
  name,
  summary,
}: {
  slug: string;
  name: string;
  summary: string;
}) {
  return (
    <Link href={`/projects/${slug}`} className="project-link">
      <div>
        <h3>{name}</h3>
        <p>{summary}</p>
      </div>
      <ArrowUpRight size={19} aria-hidden />
    </Link>
  );
}
