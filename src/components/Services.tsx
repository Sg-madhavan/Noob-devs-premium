import { services } from "../data/content";
import SectionHeading from "./ui/SectionHeading";
import Reveal from "./ui/Reveal";

export default function Services() {
  return (
    <section id="services" className="px-5 py-24 sm:px-8 md:py-32">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Our Services"
          title={
            <>
              Complete web development,{" "}
              <span className="text-gradient-accent">end to end.</span>
            </>
          }
          description="From UI/UX and frontend to backend, databases, authentication and deployment — everything your product needs under one roof."
        />

        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => {
            const Icon = s.icon;
            return (
              <Reveal key={s.title} delay={(i % 3) * 0.08}>
                <div className="group glass glow-hover relative h-full overflow-hidden rounded-2xl p-8">
                  <div
                    className={`pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full bg-gradient-to-br ${s.accent} opacity-60 blur-3xl transition-opacity duration-300 group-hover:opacity-100`}
                  />
                  <div className="relative">
                    <span className="inline-grid h-14 w-14 place-items-center rounded-2xl bg-white/5 text-accent-cyan ring-1 ring-white/10 transition-transform duration-300 group-hover:-translate-y-1">
                      <Icon className="h-7 w-7" strokeWidth={1.75} />
                    </span>
                    <h3 className="mt-6 font-display text-xl font-bold text-white">
                      {s.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-slate-400">
                      {s.desc}
                    </p>
                    <div className="mt-6 flex flex-wrap gap-2">
                      {s.tags.map((t) => (
                        <span
                          key={t}
                          className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-slate-300"
                        >
                          {t}
                        </span>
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
