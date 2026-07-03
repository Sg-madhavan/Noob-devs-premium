import { ArrowUpRight, GitBranch } from "lucide-react";
import { projects } from "../data/content";
import SectionHeading from "./ui/SectionHeading";
import Reveal from "./ui/Reveal";

export default function Portfolio() {
  return (
    <section id="portfolio" className="px-5 py-24 sm:px-8 md:py-32">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Portfolio"
          title={
            <>
              Recent projects we&apos;re{" "}
              <span className="text-gradient-accent">proud of.</span>
            </>
          }
          description="A glimpse at the kind of polished, high-performing products we deliver for clients across industries."
        />

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, i) => {
            const Icon = project.icon;
            return (
              <Reveal key={project.name} delay={(i % 3) * 0.08}>
                <div className="group glass glow-hover flex h-full flex-col overflow-hidden rounded-2xl">
                  {/* preview */}
                  <div className={`relative h-44 overflow-hidden bg-gradient-to-br ${project.gradient}`}>
                    <div className="absolute inset-0 grid-bg opacity-40" />
                    <div className="absolute inset-0 grid place-items-center">
                      <span className="grid h-16 w-16 place-items-center rounded-2xl border border-white/15 bg-base/40 text-white backdrop-blur-md transition-transform duration-500 group-hover:scale-110">
                        <Icon className="h-8 w-8" strokeWidth={1.5} />
                      </span>
                    </div>
                    <span className="absolute left-4 top-4 rounded-full bg-base/60 px-3 py-1 text-xs font-semibold text-white backdrop-blur-md">
                      {project.category}
                    </span>
                  </div>

                  {/* body */}
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="font-display text-lg font-bold text-white">
                      {project.name}
                    </h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-400">
                      {project.desc}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {project.stack.map((t) => (
                        <span
                          key={t}
                          className="rounded-md border border-white/10 bg-white/5 px-2.5 py-1 text-xs font-medium text-slate-300"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    <div className="mt-6 flex items-center gap-3">
                      <a
                        href="#contact"
                        className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-gradient-to-r from-[#00e5ff] to-[#7c3aed] px-4 py-2.5 text-sm font-semibold text-night transition-transform hover:scale-[1.03]"
                      >
                        <ArrowUpRight className="h-4 w-4" />
                        Live Demo
                      </a>
                      <a
                        href="#contact"
                        aria-label="View source on GitHub"
                        className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
                      >
                        <GitBranch className="h-4 w-4" />
                        Code
                      </a>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
