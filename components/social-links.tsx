import { Mail } from "lucide-react";
import { Github, Linkedin } from "@/components/brand-icons";
const links = [
  { name: "GitHub", href: "https://github.com/Ricardo-9", icon: Github },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/ricardo-rocha-alves-153ab229b",
    icon: Linkedin,
  },
  { name: "Email", href: "mailto:ricardorochaalves550@gmail.com", icon: Mail },
];
export function SocialLinks({ className = "" }: { className?: string }) {
  return (
    <div className={`social-links ${className}`}>
      {links.map(({ name, href, icon: Icon }) => (
        <a
          className="pill social-pill"
          href={href}
          key={name}
          {...(name !== "Email"
            ? { target: "_blank", rel: "noopener noreferrer" }
            : {})}
        >
          <Icon size={16} strokeWidth={1.6} aria-hidden="true" />
          {name}
        </a>
      ))}
    </div>
  );
}
export function Availability({
  children = "Available for Remote Roles & Projects",
}: {
  children?: React.ReactNode;
}) {
  return (
    <span className="pill availability">
      <span className="status-dot" aria-hidden="true" />
      {children}
    </span>
  );
}
