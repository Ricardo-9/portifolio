"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { type ComponentProps, type MouseEvent, useRef } from "react";

// Modified clicks and same-page anchors keep the browser's ordinary link behavior.
export function TransitionLink({
  href,
  onClick,
  ...props
}: ComponentProps<typeof Link>) {
  const router = useRouter();
  const navigating = useRef(false);
  async function navigate(event: MouseEvent<HTMLAnchorElement>) {
    onClick?.(event);
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.altKey ||
      event.shiftKey ||
      props.target === "_blank"
    )
      return;
    if (
      typeof href !== "string" ||
      !href.startsWith("/") ||
      new URL(href, location.origin).pathname === location.pathname ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    event.preventDefault();
    if (navigating.current) return;
    navigating.current = true;
    const curtain = document.getElementById("route-curtain");
    let animation: Animation | undefined;
    try {
      animation = curtain?.animate([{ opacity: 0 }, { opacity: 1 }], {
        duration: 230,
        easing: "cubic-bezier(.4,0,1,1)",
        fill: "forwards",
      });
      if (animation) await animation.finished;
      router.push(href);
      // A failed navigation must never leave the content covered.
      window.setTimeout(() => animation?.cancel(), 3000);
    } finally {
      navigating.current = false;
    }
  }
  return <Link href={href} onClick={navigate} {...props} />;
}
