import { Reveal } from "@/components/reveal";
export function SectionHeading({
  title,
  ghost,
  centered = false,
  aside,
}: {
  title: string;
  ghost?: string;
  centered?: boolean;
  aside?: string;
}) {
  return (
    <div className={`section-heading${centered ? " centered" : ""}`}>
      {ghost && (
        <span className="ghost-title" aria-hidden="true">
          {ghost}
        </span>
      )}
      <Reveal>
        <h2>/{title}</h2>
      </Reveal>
      {aside && <p className="heading-aside">{aside}</p>}
    </div>
  );
}
