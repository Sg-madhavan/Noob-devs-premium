import { ArrowRight } from "lucide-react";
import Reveal from "./ui/Reveal";

export default function CTA() {
  return (
    <section className="px-5 py-16 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-r from-[#00e5ff]/[0.14] via-[#7c3aed]/[0.14] to-[#00ffa3]/[0.14] p-10 text-center sm:p-16">
            <div className="absolute inset-0 grid-bg opacity-20" />
            <div className="pointer-events-none absolute -left-24 top-0 h-64 w-64 rounded-full bg-[#00e5ff]/20 blur-[120px]" />
            <div className="pointer-events-none absolute -right-24 bottom-0 h-64 w-64 rounded-full bg-[#7c3aed]/20 blur-[120px]" />

            <div className="relative">
              <h2 className="mx-auto max-w-2xl font-display text-3xl font-extrabold leading-tight text-white sm:text-4xl md:text-5xl">
                Ready to grow your business online?
              </h2>
              <p className="mx-auto mt-5 max-w-xl text-base text-slate-300 sm:text-lg">
                Get a stunning, high-performance website built around your goals —
                with free hosting and maintenance for a full year.
              </p>
              <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
                <a
                  href="#contact"
                  className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#00e5ff] to-[#7c3aed] px-8 py-4 text-sm font-semibold text-night shadow-[0_0_34px_rgba(0,229,255,0.45)] transition-transform hover:scale-105"
                >
                  Start Your Project
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
                <a
                  href="#estimator"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-8 py-4 text-sm font-semibold text-white transition-colors hover:bg-white/10"
                >
                  Estimate Cost
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
