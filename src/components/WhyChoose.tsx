import { Check } from "lucide-react";
import { whyChoose } from "../data/content";
import SectionHeading from "./ui/SectionHeading";
import Reveal from "./ui/Reveal";

export default function WhyChoose() {
  return (
    <section id="why-choose" className="px-5 py-24 sm:px-8 md:py-32">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Why Choose Noob-Devs"
          title={
            <>
              Premium quality,{" "}
              <span className="text-gradient-accent">zero compromises.</span>
            </>
          }
          description="Everything you need for a website that's fast, secure, scalable and built to grow your business."
        />

        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {whyChoose.map((item, i) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.label} delay={(i % 5) * 0.06}>
                <div className="group glass glow-hover relative h-full overflow-hidden rounded-2xl p-6">
                  <span className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-[#00e5ff]/10 blur-2xl transition-opacity group-hover:opacity-100" />
                  <div className="relative flex items-center gap-3">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white/5 text-accent-cyan">
                      <Icon className="h-5 w-5" strokeWidth={1.75} />
                    </span>
                    <div>
                      <h4 className="font-semibold leading-tight text-white">
                        {item.label}
                      </h4>
                      <p className="mt-1 text-xs text-slate-400">{item.text}</p>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* reassurance banner */}
        <Reveal>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 rounded-2xl border border-white/10 bg-white/[0.03] px-6 py-5 text-sm text-slate-300">
            <span className="inline-flex items-center gap-2">
              <Check className="h-4 w-4 text-accent-mint" /> Free SSL & Domain Connection
            </span>
            <span className="inline-flex items-center gap-2">
              <Check className="h-4 w-4 text-accent-mint" /> 1 Year Free Hosting
            </span>
            <span className="inline-flex items-center gap-2">
              <Check className="h-4 w-4 text-accent-mint" /> 1 Year Free Maintenance
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
