import { ArrowUpRight } from "lucide-react";
import { ToolIcon } from "@/components/tool-icon";
import { Hero } from "@/components/hero";
import { Reveal } from "@/components/reveal";
import { SelectedWork } from "@/components/selected-work";
import { Services } from "@/components/services";
import { Experience } from "@/components/experience";
import { Contact } from "@/components/contact";
import { profile, stackGroups, education, languages } from "@/lib/profile";
import { TransitionLink } from "@/components/transition-link";

export default function Home() {
  return (
    <main id="main" className="site-shell">
      <div id="top" />
      <Hero />
      <section
        className="about-section section-pad"
        aria-labelledby="about-title"
      >
        <Reveal className="about-title">
          <span className="eyebrow">A LITTLE ABOUT ME /</span>
          <h2 id="about-title">
            Strong backend foundations.
            <br />
            <span>Modern frontend execution.</span>
          </h2>
        </Reveal>
        <Reveal className="about-body" delay={0.1}>
          <h3>{profile.philosophy}</h3>
          {profile.about.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <p className="ai-note">{profile.aiWorkflow}</p>
        </Reveal>
        <Reveal className="highlights">
          <TransitionLink href="/work/accountability-buddy">
            <strong>
              500<span>+</span>
            </strong>
            <span>
              Automated tests <ArrowUpRight size={15} aria-hidden="true" />
            </span>
          </TransitionLink>
          <a href="#experience">
            <strong>
              ~9<span> months</span>
            </strong>
            <span>Remote software team experience</span>
          </a>
          <a href="#work">
            <strong>
              Full stack<span>.</span>
            </strong>
            <span>Real business web projects + REST APIs</span>
          </a>
        </Reveal>
      </section>
      <SelectedWork />
      <Services />
      <section
        className="stack-section panel section-pad"
        aria-labelledby="stack-title"
      >
        <Reveal>
          <div className="stack-heading">
            <h2 id="stack-title">/MY TOOLKIT</h2>
            <p>
              The tools behind the work.
              <br />
              Applied with purpose, always learning.
            </p>
          </div>
        </Reveal>
        <div className="stack-grid">
          {stackGroups.map((group, i) => (
            <Reveal key={group.label} delay={i * 0.055}>
              <span className="eyebrow">
                0{i + 1} / {group.label}
              </span>
              <ul>
                {group.items.map((item) => (
                  <li key={item}>
                    <ToolIcon name={item} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </section>
      <Experience />
      <section
        className="background-section section-pad"
        aria-labelledby="background-title"
      >
        <Reveal>
          <h2 id="background-title">/BACKGROUND</h2>
        </Reveal>
        <div className="background-columns">
          <div>
            <p className="eyebrow">EDUCATION</p>
            {education.map((item) => (
              <div className="education-entry" key={item.institution}>
                <h3>{item.degree}</h3>
                <p>{item.institution}</p>
                <span>
                  {item.period} · {item.status}
                </span>
              </div>
            ))}
          </div>
          <div className="languages">
            <p className="eyebrow">LANGUAGES</p>
            {languages.map((item) => (
              <div key={item.name}>
                <h3>
                  {item.name} <span>— {item.level}</span>
                </h3>
                {item.note && <p>{item.note}</p>}
              </div>
            ))}
            <p className="background-note">
              Based in Brazil.
              <br />
              Open to collaborating across borders.
            </p>
          </div>
        </div>
      </section>
      <Contact />
    </main>
  );
}
