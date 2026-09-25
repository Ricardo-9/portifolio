import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { TransitionLink } from "@/components/transition-link";
import type { Project } from "@/lib/projects";
export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="project-card">
      <TransitionLink
        href={`/work/${project.slug}`}
        className="project-card-link"
        aria-label={`View ${project.title} — ${project.subtitle} case study`}
      >
        <div
          className={`project-media ${project.filter === "engineering" ? "project-media-engineering" : ""}`}
        >
          <Image
            src={project.image}
            alt={project.imageAlt}
            fill
            sizes="(max-width: 700px) 90vw, (max-width: 1440px) 40vw, 570px"
          />
          <span className="project-label">{project.label}</span>
          <span className="project-arrow">
            <ArrowUpRight size={27} strokeWidth={1.4} aria-hidden="true" />
          </span>
        </div>
        <div className="project-info">
          <span className="project-number">/{project.number}</span>
          <h3>
            {project.title} <span>— {project.subtitle}</span>
          </h3>
          <div className="project-tags">
            <span className="pill">{project.category}</span>
            <span className="pill">
              {project.filter === "engineering"
                ? "TypeScript"
                : project.technologies[0]}
            </span>
          </div>
        </div>
      </TransitionLink>
    </article>
  );
}
