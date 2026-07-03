import { Database, BarChart3 } from "lucide-react";
import { optionalServices } from "../data/content";
import SectionHeading from "./ui/SectionHeading";
import Reveal from "./ui/Reveal";

export default function OptionalServices() {
  return (
    <section id="optional-services" className="px-5 py-24 sm:px-8 md:py-32">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Optional Services"
          title={
            <>
              Data &amp; analytics,{" "}
              <span className="text-gradient-accent">done for you.</span>
            </>
          }
          description="Beyond web development, we offer optional data services to help you understand, manage and grow with your data."
        />

        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {optionalServices.map((s, i) => {
            const Icon = s.icon;
            return (
              <Reveal key={s.title} delay={(i % 3) * 0.08}>
                <div className="group glass glow-hover relative h-full overflow-hidden rounded-2xl p-7">
                  <div className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-[#00e5ff]/10 blur-2xl transition-opacity duration-300 group-hover:opacity-100" />
                  <div className="relative">
                    <span className="inline-grid h-12 w-12 place-items-center rounded-xl bg-white/5 text-accent-cyan ring-1 ring-white/10">
                      <Icon className="h-6 w-6" strokeWidth={1.75} />
                    </span>
                    <h3 className="mt-5 font-display text-lg font-bold text-white">
                      {s.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-400">
                      {s.text}
                    </p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* Extra tooling highlight */}
        <Reveal>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] px-6 py-5">
            {["Power BI", "Excel Automation", "Reports"].map((t) => (
              <span
                key={t}
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-slate-200"
              >
                <BarChart3 className="h-4 w-4 text-accent-mint" />
                {t}
              </span>
            ))}
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-slate-200">
              <Database className="h-4 w-4 text-accent-cyan" />
              SQL &amp; Database Management
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
