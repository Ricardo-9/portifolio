"use client";

import { ArrowUpRight, X } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { Reveal } from "@/components/reveal";
import { services } from "@/lib/profile";

const ease = [0.22, 1, 0.36, 1] as const;

function ServiceRow({
  service,
  index,
  open,
  onToggle,
}: {
  service: (typeof services)[number];
  index: number;
  open: boolean;
  onToggle: () => void;
}) {
  const reduceMotion = useReducedMotion();
  const duration = reduceMotion ? 0 : 0.5;
  const panelId = `service-panel-${index}`;
  const triggerId = `service-trigger-${index}`;

  return (
    <motion.article
      className="service-row"
      data-open={open}
      initial={false}
      animate={{
        backgroundColor: open ? "#252525" : "rgba(37,37,37,0)",
        color: open ? "#ffffff" : "#242424",
      }}
      transition={{ duration, ease }}
    >
      <h3 className="service-heading">
        <button
          type="button"
          className="service-trigger"
          id={triggerId}
          aria-expanded={open}
          aria-controls={panelId}
          onClick={onToggle}
        >
          <span className="service-title">{service.title}</span>
          <span className="service-toggle-icon" aria-hidden="true">
            {open ? (
              <X strokeWidth={1.25} />
            ) : (
              <ArrowUpRight strokeWidth={1.25} />
            )}
          </span>
        </button>
      </h3>
      <motion.div
        id={panelId}
        role="region"
        aria-labelledby={triggerId}
        aria-hidden={!open}
        inert={!open}
        className="service-content"
        initial={false}
        animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }}
        transition={{
          height: { duration, ease },
          opacity: {
            duration: reduceMotion ? 0 : 0.28,
            delay: open && !reduceMotion ? 0.1 : 0,
          },
        }}
      >
        <div className="service-content-inner">
          <p className="service-description">{service.description}</p>
        </div>
      </motion.div>
    </motion.article>
  );
}

export function Services() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="services"
      className="services-section section-pad"
      aria-labelledby="services-heading"
    >
      <Reveal className="services-section-header">
        <h2 id="services-heading">/SERVICES</h2>
        <span className="section-annotation">
          From interface to infrastructure.
        </span>
      </Reveal>
      <div className="services-list">
        {services.map((service, index) => (
          <Reveal key={service.title} delay={index * 0.07}>
            <ServiceRow
              service={service}
              index={index}
              open={openIndex === index}
              onToggle={() => setOpenIndex(openIndex === index ? null : index)}
            />
          </Reveal>
        ))}
      </div>
      <noscript>
        <style>{`.services-list { display: none; }`}</style>
        <div className="services-fallback">
          {services.map((service) => (
            <details
              key={service.title}
              name="services-fallback"
              className="service-fallback-row"
            >
              <summary>{service.title}</summary>
              <p>{service.description}</p>
            </details>
          ))}
        </div>
      </noscript>
    </section>
  );
}
