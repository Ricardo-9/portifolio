"use client";
import { useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Availability } from "@/components/social-links";
const links = [
  { label: "Work", id: "work", count: "03" },
  { label: "Services", id: "services", count: "04" },
  { label: "Experience", id: "experience", count: "02" },
  { label: "Contact", id: "contact" },
];
export function Navigation() {
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  return (
    <header
      className="site-header"
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          menuButton.current?.focus();
        }
      }}
    >
      <Availability />
      <nav className="desktop-nav" aria-label="Main navigation">
        {links.map((link) => (
          <a key={link.id} href={`#${link.id}`}>
            {link.label}
            {link.count && <span>[{link.count}]</span>}
          </a>
        ))}
      </nav>
      <a
        href="mailto:ricardorochaalves550@gmail.com"
        className="button button-dark nav-cta"
      >
        Let’s Talk <ArrowUpRight size={18} aria-hidden="true" />
      </a>
      <button
        ref={menuButton}
        className="mobile-menu-button pill"
        aria-label={open ? "Close navigation" : "Open navigation"}
        aria-expanded={open}
        aria-controls="mobile-navigation"
        onClick={() => setOpen(!open)}
      >
        {open ? <X size={20} /> : <Menu size={20} />}
      </button>
      {open && (
        <nav
          id="mobile-navigation"
          className="mobile-nav"
          aria-label="Mobile navigation"
        >
          {links.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={() => setOpen(false)}
            >
              {link.label}
              <ArrowUpRight size={20} aria-hidden="true" />
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
