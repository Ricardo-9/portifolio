import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Github } from "@/components/brand-icons";
import { getProject, projects } from "@/lib/projects";
import { TransitionLink } from "@/components/transition-link";
import { ProjectCard } from "@/components/project-card";
import { Contact } from "@/components/contact";
import { Availability } from "@/components/social-links";
import { Reveal } from "@/components/reveal";
export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  return project
    ? {
        title: `${project.title} — ${project.subtitle}`,
        description: project.description,
        openGraph: {
          title: `${project.title} — Ricardo Alves`,
          description: project.description,
        },
      }
    : {};
}
export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  const related = projects.filter((p) => p.slug !== slug).slice(0, 2);
  return (
    <main className="site-shell case-shell" id="main">
      <div id="top" />
      <article className="case-study panel">
        <div className="case-nav">
          <TransitionLink href="/#work" className="button button-light">
            <ArrowLeft size={16} aria-hidden="true" />
            Back to work
          </TransitionLink>
          <Availability />
        </div>
        <header className="case-header">
          <div className="case-heading">
            <div className="case-badges">
              <span className="pill">{project.label}</span>
              <span className="pill">{project.category}</span>
            </div>
            <h1>
              {project.title}
              <span>{project.subtitle}</span>
            </h1>
            <p>{project.description}</p>
            <div className="case-links">
              {project.liveUrl && (
                <a
                  className="button button-dark"
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Live Preview <ArrowUpRight size={17} aria-hidden="true" />
                </a>
              )}
              {project.githubUrl && (
                <a
                  className="button button-dark"
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Github size={17} aria-hidden="true" />
                  View GitHub <ArrowUpRight size={17} aria-hidden="true" />
                </a>
              )}
              <a className="button button-light" href="#contact">
                Contact Me <ArrowUpRight size={17} aria-hidden="true" />
              </a>
            </div>
          </div>
          <dl className="case-meta">
            <div>
              <dt>Role</dt>
              <dd>{project.role}</dd>
            </div>
            <div>
              <dt>Project type</dt>
              <dd>{project.category}</dd>
            </div>
            <div>
              <dt>Technologies</dt>
              <dd>{project.technologies.join(" · ")}</dd>
            </div>
          </dl>
        </header>
        <div className="case-hero-image">
          <Image
            src={project.image}
            alt={project.imageAlt}
            width={1440}
            height={1000}
            sizes="(max-width: 700px) 94vw, 80vw"
            preload
          />
        </div>
        {project.filter === "engineering" && (
          <div className="engineering-highlight">
            <div>
              <strong>
                500<span>+</span>
              </strong>
              <p>Automated tests</p>
            </div>
            <div>
              <h2>Confidence, built into the code.</h2>
              <p>
                Vitest + Supertest · Business rules · HTTP endpoints ·
                Authentication · Authorization · Validation
              </p>
            </div>
          </div>
        )}
        <div className="case-story">
          <Reveal className="story-row">
            <span className="eyebrow">01 / OVERVIEW</span>
            <div>
              <h2>A closer look at the work.</h2>
              <p>{project.overview}</p>
            </div>
          </Reveal>
          <Reveal className="story-row">
            <span className="eyebrow">02 / THE CHALLENGE</span>
            <div>
              <h2>The problem comes first.</h2>
              <p>{project.challenge}</p>
            </div>
          </Reveal>
          <Reveal className="story-row">
            <span className="eyebrow">03 / APPROACH</span>
            <div>
              <h2>Clear decisions. Deliberate execution.</h2>
              <p>{project.approach}</p>
            </div>
          </Reveal>
          <Reveal className="story-row">
            <span className="eyebrow">04 / MY CONTRIBUTION</span>
            <ul>
              {project.contributions.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Reveal>
          <Reveal className="story-row">
            <span className="eyebrow">05 / IMPLEMENTATION</span>
            <ul>
              {project.implementation.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Reveal>
          <Reveal className="story-row">
            <span className="eyebrow">06 / CURRENT STATE</span>
            <div>
              <p>{project.result}</p>
            </div>
          </Reveal>
        </div>
        <section className="case-gallery" aria-label="Project gallery">
          {project.gallery
            .filter((item) => item.src !== project.image)
            .map((item) => (
              <Reveal key={item.src}>
                <figure>
                  <Image
                    src={item.src}
                    alt={item.alt}
                    width={item.src.endsWith(".png") ? 2728 : 1440}
                    height={item.src.endsWith(".png") ? 1544 : 1000}
                    sizes="(max-width:700px) 90vw, 80vw"
                  />
                  <figcaption>{item.alt}</figcaption>
                </figure>
              </Reveal>
            ))}
        </section>
        <section className="more-work">
          <h2>/MORE WORK</h2>
          <div className="project-grid">
            {related.map((item) => (
              <ProjectCard project={item} key={item.slug} />
            ))}
          </div>
        </section>
      </article>
      <Contact />
    </main>
  );
}
