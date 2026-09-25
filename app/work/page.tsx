import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import { projects } from "@/lib/projects";
import { ProjectCard } from "@/components/project-card";
import { Contact } from "@/components/contact";
import { Availability } from "@/components/social-links";
import { TransitionLink } from "@/components/transition-link";
import { SectionHeading } from "@/components/section-heading";
export const metadata: Metadata = {
  title: "Selected Work",
  description:
    "Real business websites, frontend explorations, and tested backend systems by Ricardo Rocha Alves.",
};
export default function Work() {
  return (
    <main className="site-shell" id="main">
      <div id="top" />
      <section className="panel all-work section-pad">
        <div className="case-nav">
          <TransitionLink href="/#work" className="button button-light">
            <ArrowLeft size={17} aria-hidden="true" />
            Back
          </TransitionLink>
          <Availability />
        </div>
        <SectionHeading title="ALL WORK" ghost="PORTFOLIO" centered />
        <p className="all-work-intro">
          From the first interaction to the business logic behind it.
        </p>
        <div className="project-grid">
          {projects.map((project) => (
            <ProjectCard project={project} key={project.slug} />
          ))}
        </div>
      </section>
      <Contact />
    </main>
  );
}
