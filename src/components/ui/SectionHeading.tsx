import type { ReactNode } from "react";
import Reveal from "./Reveal";

interface SectionHeadingProps {
  eyebrow?: string;
  title?: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  className?: string;
}

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  className = "",
}: SectionHeadingProps) {
  const isCenter = align === "center";
  return (
    <div
      className={`${isCenter ? "mx-auto text-center" : "text-left"} max-w-3xl ${className}`}
    >
      {eyebrow && (
        <Reveal>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-accent-cyan">
            <span className="h-1.5 w-1.5 rounded-full bg-accent-cyan shadow-[0_0_10px_2px_rgba(0,229,255,0.7)]" />
            {eyebrow}
          </span>
        </Reveal>
      )}
      {title && (
        <Reveal delay={0.08}>
          <h2 className="mt-5 font-display text-3xl font-bold leading-tight text-white sm:text-4xl md:text-5xl">
            {title}
          </h2>
        </Reveal>
      )}
      {description && (
        <Reveal delay={0.16}>
          <p
            className={`mt-5 text-base leading-relaxed text-slate-400 sm:text-lg ${
              isCenter ? "mx-auto" : ""
            } max-w-2xl`}
          >
            {description}
          </p>
        </Reveal>
      )}
    </div>
  );
}
