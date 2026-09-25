import { Portrait } from "@/components/portrait";
import { ArrowUpRight } from "lucide-react";
import { Navigation } from "@/components/navigation";
import { SocialLinks } from "@/components/social-links";
export function Hero() {
  return (
    <section
      className="hero-frame"
      aria-label="Ricardo Alves — Full Stack Developer"
    >
      <div className="hero panel">
        <Navigation />
        <h1 className="hero-name">
          <span className="name-outline">RICARDO</span>
          <span className="name-solid">ALVES</span>
          <span className="sr-only"> — Full Stack Developer</span>
        </h1>
        <Portrait />
        <div className="hero-intro">
          <p className="hero-role">Full Stack Developer</p>
          <p>
            I build polished web experiences and reliable backend systems — from
            conversion-focused interfaces to structured and tested REST APIs.
          </p>
          <a className="button button-dark" href="#work">
            View Selected Work <ArrowUpRight size={18} aria-hidden="true" />
          </a>
        </div>
        <SocialLinks className="hero-socials" />
        <div className="hero-caption" aria-hidden="true">
          <span>BASED IN BRAZIL · WORKING EVERYWHERE</span>
          <span>SCROLL TO EXPLORE ↓</span>
        </div>
      </div>
    </section>
  );
}
