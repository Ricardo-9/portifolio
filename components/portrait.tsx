"use client";

import Image from "next/image";
import type { PointerEvent } from "react";

export function Portrait() {
  function moveSpotlight(event: PointerEvent<HTMLDivElement>) {
    const portrait = event.currentTarget;
    if (
      event.pointerType !== "mouse" ||
      !window.matchMedia("(hover: hover) and (pointer: fine)").matches
    )
      return;
    const rect = portrait.getBoundingClientRect();
    portrait.style.setProperty(
      "--portrait-x",
      `${event.clientX - rect.left}px`,
    );
    portrait.style.setProperty("--portrait-y", `${event.clientY - rect.top}px`);
    portrait.dataset.spotlight = "true";
  }

  return (
    <div
      className="hero-portrait"
      onPointerMove={moveSpotlight}
      onPointerLeave={(event) => {
        delete event.currentTarget.dataset.spotlight;
      }}
    >
      <Image
        className="portrait-monochrome"
        src="/images/ricardo-portrait.webp"
        alt="Ricardo Rocha Alves"
        width={1110}
        height={1100}
        sizes="(max-width: 700px) 90vw, 52vw"
        preload
      />
      <div className="portrait-color" aria-hidden="true">
        <Image
          src="/images/ricardo-portrait.webp"
          alt=""
          width={1110}
          height={1100}
          sizes="(max-width: 700px) 90vw, 52vw"
        />
      </div>
    </div>
  );
}
