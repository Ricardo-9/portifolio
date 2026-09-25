import {
  CircleCheck,
  FlaskConical,
  GitPullRequest,
  ScanEye,
  MonitorSmartphone,
  Network,
  Sparkles,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import { toolIconPaths } from "@/lib/tool-icon-paths";
const brands: Record<string, string> = {
  React: "react",
  "React Native": "react",
  "Next.js": "nextdotjs",
  TypeScript: "typescript",
  JavaScript: "javascript",
  "Tailwind CSS": "tailwindcss",
  Expo: "expo",
  "Node.js": "nodedotjs",
  Express: "express",
  PostgreSQL: "postgresql",
  "Prisma ORM": "prisma",
  Supabase: "supabase",
  JWT: "jsonwebtokens",
  Zod: "zod",
  Vitest: "vitest",
  "Swagger / OpenAPI": "swagger",
  Git: "git",
  GitHub: "github",
  Docker: "docker",
  Vercel: "vercel",
  Render: "render",
  Jira: "jira",
};
const concepts: Record<string, LucideIcon> = {
  "Responsive Design": MonitorSmartphone,
  "REST APIs": Network,
  Supertest: FlaskConical,
  "Automated Testing": CircleCheck,
  "Integration Testing": Workflow,
  "Pull Requests": GitPullRequest,
  "Code Review": ScanEye,
  "AI-assisted Development": Sparkles,
};
export function ToolIcon({ name }: { name: string }) {
  const path = toolIconPaths[brands[name]];
  if (path)
    return (
      <svg
        className="tool-icon"
        width="17"
        height="17"
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
        focusable="false"
      >
        <path d={path} />
      </svg>
    );
  const Icon = concepts[name] ?? Workflow;
  return (
    <Icon
      className="tool-icon"
      size={17}
      strokeWidth={1.5}
      aria-hidden="true"
    />
  );
}
