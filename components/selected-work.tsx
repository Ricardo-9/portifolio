"use client";
import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/lib/projects";
import { ProjectCard } from "@/components/project-card";
import { SectionHeading } from "@/components/section-heading";
import { TransitionLink } from "@/components/transition-link";
const filters = [
  { key: "all", label: "All" },
  { key: "engineering", label: "Engineering" },
  { key: "exploration", label: "Exploration" },
] as const;
export function SelectedWork() {
  const [filter, setFilter] = useState<string>("all");
  const reduced = useReducedMotion();
  const visible = projects.filter(
    (p) => filter === "all" || p.filter === filter,
  );
  return (
    <section
      className="work-section panel section-pad"
      id="work"
      aria-label="Selected work"
    >
      <SectionHeading title="SELECTED WORK" ghost="PORTFOLIO" centered />
      <div className="work-toolbar">
        <div className="work-filters" role="group" aria-label="Filter projects">
          {filters.map((item) => (
            <button
              key={item.key}
              aria-pressed={filter === item.key}
              onClick={() => setFilter(item.key)}
            >
              {item.label}
              <span className="filter-dot" />
            </button>
          ))}
        </div>
        <TransitionLink href="/work" className="button button-light">
          View All Work <ArrowUpRight size={18} aria-hidden="true" />
        </TransitionLink>
      </div>
      <div className="sr-only" role="status">
        {visible.length} projects shown
      </div>
      <motion.div layout={!reduced} className="project-grid">
        <AnimatePresence mode="popLayout" initial={false}>
          {visible.map((project, i) => (
            <motion.div
              key={project.slug}
              layout={!reduced}
              initial={{ opacity: 0, y: reduced ? 0 : 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: reduced ? 1 : 0.97 }}
              transition={{
                duration: reduced ? 0 : 0.4,
                delay: reduced ? 0 : i * 0.045,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <ProjectCard project={project} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
      <p className="work-footnote">
        <span>Concept websites. Considered interfaces. Reliable systems.</span>
        <span>SELECTED WORK / 01—03</span>
      </p>
    </section>
  );
}
