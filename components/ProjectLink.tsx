import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

export function ProjectLink({
  slug,
  name,
  summary,
  status,
}: {
  slug: string;
  name: string;
  summary: string;
  status?: string;
}) {
  return (
    <Link href={`/projects/${slug}`} className="project-link">
      <div>
        <h3>{name}</h3>
        <p>{summary}</p>
        {status && <p className="project-status">{status}</p>}
      </div>
      <ArrowUpRight size={19} aria-hidden />
    </Link>
  );
}
