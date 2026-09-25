"use client";
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

export function RouteCurtain() {
  const pathname = usePathname();
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const curtain = ref.current;
    if (!curtain || !curtain.getAnimations().length) return;
    curtain.getAnimations().forEach((animation) => animation.cancel());
    const reveal = curtain.animate([{ opacity: 1 }, { opacity: 0 }], {
      duration: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? 0
        : 380,
      easing: "cubic-bezier(.22,1,.36,1)",
    });
    return () => reveal.cancel();
  }, [pathname]);
  return (
    <div
      id="route-curtain"
      className="route-curtain"
      ref={ref}
      aria-hidden="true"
    />
  );
}
