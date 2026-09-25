import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { SocialLinks, Availability } from "@/components/social-links";
import { Reveal } from "@/components/reveal";
export function Contact() {
  return (
    <section
      id="contact"
      className="contact-section panel"
      aria-labelledby="contact-title"
    >
      <Reveal className="contact-content">
        <Availability>Available for Remote Opportunities</Availability>
        <h2 id="contact-title">
          HAVE A PROJECT
          <br className="mobile-break" /> OR ROLE IN MIND?
        </h2>
        <p>
          I’m open to remote software opportunities, freelance projects
          <br className="desktop-break" /> and conversations about useful
          products.
        </p>
        <a
          className="button button-dark contact-button"
          href="mailto:ricardorochaalves550@gmail.com"
        >
          Contact Me <ArrowUpRight size={20} aria-hidden="true" />
        </a>
      </Reveal>
      <div className="contact-socials">
        <a href="#top" className="pill identity-pill">
          <Image
            src="/images/ricardo-avatar.webp"
            width={32}
            height={32}
            alt=""
          />
          Ricardo Rocha Alves
        </a>
        <SocialLinks />
      </div>
      <div className="footer-note">
        <span>© {new Date().getFullYear()} Ricardo Rocha Alves</span>
        <span>Thoughtfully designed. Carefully built.</span>
        <a href="#top">Back to top ↑</a>
      </div>
    </section>
  );
}
