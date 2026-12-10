import type { Metadata } from "next";
import Image from "next/image";
import { ProjectLink } from "@/components/ProjectLink";
import { Section } from "@/components/Section";
import { education, experience, projects, research, site, stackGroups } from "@/content/site";

const shareTitle = `${site.shortName} — Software Engineer`;
const shareDescription =
  "I build web and mobile apps, explore new technologies, and turn ideas into useful software.";
const shareImage = {
  url: "/usher-ponce-social.png",
  width: 1200,
  height: 630,
  alt: `Black-and-white portrait of ${site.shortName}, software engineer`,
};

export const metadata: Metadata = {
  title: { absolute: shareTitle },
  alternates: { canonical: "/" },
  openGraph: {
    title: shareTitle,
    description: shareDescription,
    siteName: site.shortName,
    url: "/",
    type: "website",
    images: [shareImage],
  },
  twitter: {
    card: "summary_large_image",
    title: shareTitle,
    description: shareDescription,
    images: [shareImage],
  },
};

export default function Home() {
  const resumeHref =
    site.resumeHref ?? `mailto:${site.email}?subject=${encodeURIComponent("Résumé request")}`;

  return (
    <main id="main-content" className="shell" tabIndex={-1}>
      <header className="hero">
        <Image
          src={site.portrait}
          alt={`Portrait of ${site.name}`}
          width={1120}
          height={1120}
          preload
          className="hero-portrait"
        />
        <div className="hero-copy">
          <div className="location">Based in the {site.location}</div>
          <h1>{site.shortName}</h1>
          <p>{site.description}</p>
          <p>
            Right now I’m building internal tools at <strong>ASHCOL</strong> and
            taking on client projects through <strong>Lamig Technologies</strong>,
            a company I started.
          </p>
          <ul className="profile-links">
            {site.links.map(({ href, label }) => (
              <li key={href}>
                <a href={href}>{label} <span aria-hidden>↗</span></a>
              </li>
            ))}
            <li>
              <a href={resumeHref} download={site.resumeHref ? true : undefined}>
                {site.resumeHref ? "Résumé" : "Request résumé"} <span aria-hidden>↗</span>
              </a>
            </li>
          </ul>
        </div>
      </header>

      <Section id="work" title="Selected work">
        <ul className="project-list">
          {projects.map((project) => (
            <li key={project.slug}>
              <ProjectLink
                {...project}
                status={project.status === "In development" ? project.status : undefined}
              />
            </li>
          ))}
        </ul>
      </Section>

      <Section id="experience" title="Experience">
        <ul className="experience-list">
          {experience.map(({ org, orgHref, title, period }) => (
            <li key={org}>
              <div>
                <h3>{orgHref ? <a href={orgHref}>{org} <span aria-hidden>↗</span></a> : org}</h3>
                <p>{title}</p>
              </div>
              <p>{period}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="research" title="Research">
        <ProjectLink {...research} />
      </Section>

      <Section id="education" title="Education">
        <h3>{education.school}</h3>
        <p className="supporting-text">{education.degree} · {education.major}</p>
        <p className="supporting-text">{education.period}</p>
      </Section>

      <Section id="stack" title="Stack">
        <dl className="stack-list">
          {stackGroups.map(({ group, items }) => (
            <div key={group}>
              <dt>{group}</dt>
              <dd>{items.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section id="contact" title="Contact">
        <p className="supporting-text">If you’d like to talk about a project, send me an email.</p>
        <a className="contact-link" href={`mailto:${site.email}`}>{site.email} <span aria-hidden>↗</span></a>
      </Section>
    </main>
  );
}
