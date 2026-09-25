import { Plus } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { experience } from "@/lib/profile";

function ExperienceRow({ entry }: { entry: (typeof experience)[number] }) {
  return (
    <details className="experience-row" name="experience-details">
      <summary className="experience-trigger">
        <span className="experience-position">
          <span className="experience-company">{entry.company}</span>
          <span className="experience-role">{entry.role}</span>
          <span className="experience-summary">{entry.summary}</span>
        </span>
        <span className="experience-meta">
          <span className="experience-period">{entry.period}</span>
          <span className="experience-location">{entry.location}</span>
        </span>
        <Plus
          className="experience-expand-icon"
          size={20}
          strokeWidth={1.3}
          aria-hidden="true"
        />
      </summary>
      <div className="experience-details">
        {entry.details.map((detail) => (
          <p key={detail}>{detail}</p>
        ))}
      </div>
    </details>
  );
}

export function Experience() {
  return (
    <section
      id="experience"
      className="experience-section panel section-pad"
      aria-labelledby="experience-heading"
    >
      <div className="experience-section-header">
        <span className="experience-ghost" aria-hidden="true">
          EXPERIENCE
        </span>
        <Reveal>
          <h2 id="experience-heading">/EXPERIENCE</h2>
        </Reveal>
        <p className="experience-section-note">
          Professional + independent experience
        </p>
      </div>
      <div className="experience-list">
        {experience.map((entry, index) => (
          <Reveal key={entry.company} delay={index * 0.1}>
            <ExperienceRow entry={entry} />
          </Reveal>
        ))}
      </div>
      <p className="experience-footer-note">
        Backend foundations. Modern web experience.
      </p>
    </section>
  );
}
