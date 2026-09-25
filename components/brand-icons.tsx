import type { SVGProps } from "react";
type IconProps = SVGProps<SVGSVGElement> & { size?: number };
export function Github({ size = 18, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path
        d="M9 19c-4.3 1.4-4.3-2.4-6-3m12 6v-3.7c0-1 .1-1.4-.5-2 3.1-.3 6.3-1.5 6.3-7a5.5 5.5 0 0 0-1.5-3.8c.2-.5.7-2-.2-3.8 0 0-1.3-.4-4.1 1.5a14 14 0 0 0-7.5 0C4.7 1.3 3.4 1.7 3.4 1.7c-.9 1.8-.4 3.3-.2 3.8a5.5 5.5 0 0 0-1.5 3.8c0 5.5 3.2 6.7 6.3 7-.5.5-.6 1.2-.5 2V22"
        transform="translate(1 0) scale(.94)"
      />
    </svg>
  );
}
export function Linkedin({ size = 18, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      {...props}
    >
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <path d="M7.5 10v7M11.5 17v-7m0 3c0-4 5-4 5 0v4" />
      <circle cx="7.5" cy="7.1" r=".8" fill="currentColor" stroke="none" />
    </svg>
  );
}
