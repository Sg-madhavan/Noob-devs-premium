import { techGroups } from "../data/content";
import SectionHeading from "./ui/SectionHeading";
import Reveal from "./ui/Reveal";

export default function TechStack() {
  return (
    <section id="tech-stack" className="px-5 py-24 sm:px-8 md:py-32">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Technology Stack"
          title={
            <>
              Modern tools,{" "}
              <span className="text-gradient-accent">masterful results.</span>
            </>
          }
          description="We build with battle-tested, future-ready technologies so your product stays fast, secure and maintainable."
        />

        <div className="mt-16 space-y-6">
          {techGroups.map((group, gi) => {
            const GroupIcon = group.icon;
            return (
              <Reveal key={group.label} delay={gi * 0.05}>
                <div className="gradient-border overflow-hidden rounded-2xl">
                  <div className="flex flex-col gap-6 p-7 md:flex-row">
                    {/* group header */}
                    <div className="flex shrink-0 items-center gap-3 md:w-48 md:flex-col md:items-start">
                      <span className="inline-grid h-12 w-12 place-items-center rounded-xl bg-white/5 ring-1 ring-white/10">
                        <GroupIcon className={`h-6 w-6 ${group.accent}`} strokeWidth={1.75} />
                      </span>
                      <span className="font-display text-base font-bold uppercase tracking-wide text-white">
                        {group.label}
                      </span>
                    </div>
                    {/* items */}
                    <div className="grid flex-1 grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                      {group.items.map((item) => (
                        <div
                          key={item.name}
                          className="group rounded-xl border border-white/10 bg-white/[0.03] p-4 transition-all duration-300 hover:border-white/20 hover:bg-white/[0.06]"
                        >
                          <div className="flex items-center gap-2">
                            <span className={`h-2 w-2 rounded-full bg-current ${group.accent}`} />
                            <span className="font-semibold text-white">{item.name}</span>
                          </div>
                          <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                            {item.desc}
                          </p>
                        </div>
                      ))}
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
