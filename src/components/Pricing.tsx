import { Check } from "lucide-react";
import { pricingPlans } from "../data/content";
import SectionHeading from "./ui/SectionHeading";
import Reveal from "./ui/Reveal";

export default function Pricing() {
  return (
    <section id="pricing" className="px-5 py-24 sm:px-8 md:py-32">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Pricing"
          title={
            <>
              Transparent pricing for{" "}
              <span className="text-gradient-accent">every ambition.</span>
            </>
          }
          description="Three flexible packages designed to fit personal projects, startups and growing businesses. Every plan includes a full year of free hosting and maintenance."
        />

        <div className="mt-16 grid items-stretch gap-6 lg:grid-cols-3">
          {pricingPlans.map((plan, i) => (
            <Reveal key={plan.name} delay={i * 0.1} className="h-full">
              <div
                className={`relative flex h-full flex-col rounded-3xl border p-8 transition-all duration-300 ${
                  plan.popular
                    ? "border-transparent bg-surface shadow-[0_0_60px_-20px_rgba(124,58,237,0.6)] lg:-translate-y-4"
                    : "border-white/10 bg-surface/60 hover:-translate-y-2 hover:border-white/20"
                }`}
              >
                {plan.popular && (
                  <div className="pointer-events-none absolute inset-0 rounded-3xl bg-gradient-to-br from-[#00e5ff]/20 via-[#7c3aed]/15 to-transparent" />
                )}
                {plan.popular && (
                  <span className="absolute -top-3 right-6 rounded-full bg-gradient-to-r from-[#00e5ff] to-[#7c3aed] px-4 py-1.5 text-xs font-bold uppercase tracking-wide text-night shadow-[0_0_20px_rgba(0,229,255,0.5)]">
                    Most Popular
                  </span>
                )}

                <div className="relative">
                  <h3 className="font-display text-xl font-bold text-white">{plan.name}</h3>
                  <p className="mt-1 text-sm text-slate-400">{plan.tagline}</p>

                  <div className="mt-6 flex items-end gap-2">
                    <span className="font-display text-4xl font-extrabold text-white">
                      {plan.price}
                    </span>
                    <span className="mb-1 text-sm text-slate-500">/ {plan.period}</span>
                  </div>

                  <a
                    href="#contact"
                    className={`mt-7 inline-flex w-full items-center justify-center rounded-xl px-6 py-3.5 text-sm font-semibold transition-transform hover:scale-[1.02] ${
                      plan.popular
                        ? "bg-gradient-to-r from-[#00e5ff] to-[#7c3aed] text-base shadow-[0_0_30px_rgba(0,229,255,0.4)]"
                        : "border border-white/15 bg-white/5 text-white hover:bg-white/10"
                    }`}
                  >
                    {plan.cta}
                  </a>

                  <ul className="mt-8 space-y-3.5">
                    {plan.features.map((f) => (
                      <li key={f} className="flex items-start gap-3 text-sm text-slate-300">
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-accent-mint"
                          strokeWidth={3}
                        />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
