import type { Metadata } from "next";
import Image from "next/image";
import { ProjectLink } from "@/components/ProjectLink";
import { Section } from "@/components/Section";
import { education, experience, projects, research, site, stackGroups } from "@/content/site";

const shareTitle = "Usher Kielvin Ponce — Software Engineer";
const shareDescription =
  "I'm Usher Kielvin Ponce, a software engineer and founder of Lamig Technologies based in the Philippines. I build web apps, mobile apps, and business systems.";
const shareImage = {
  url: "https://usherponce.com/og-image.png",
  width: 1200,
  height: 630,
  alt: `Portfolio banner for ${site.name}, software engineer`,
};

export const metadata: Metadata = {
  title: { absolute: shareTitle },
  description: shareDescription,
  alternates: { canonical: "https://usherponce.com/" },
  openGraph: {
    title: shareTitle,
    description: shareDescription,
    siteName: site.name,
    url: "https://usherponce.com/",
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
  return (
    <main id="main-content" className="shell" tabIndex={-1}>
      <header className="hero">
        <div className="hero-heading">
          <h1>{site.name}</h1>
          <p className="hero-role">Software Engineer &amp; Founder</p>
        </div>
        <div className="hero-portrait">
          <Image
            src="/usher-portrait-transparent.webp"
            alt={`Portrait of ${site.name}`}
            width={768}
            height={768}
            preload
          />
        </div>
        <div className="hero-copy">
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
          </ul>
        </div>
      </header>

      <Section id="work" title="Selected work">
        <ul className="project-list">
          {projects.filter(({ featured }) => featured).map((project) => (
            <li key={project.slug}>
              <ProjectLink slug={project.slug} name={project.name} summary={project.summary} />
            </li>
          ))}
          <li id="research" tabIndex={-1}>
            <ProjectLink slug={research.slug} name={research.name} summary={research.summary} />
          </li>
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
