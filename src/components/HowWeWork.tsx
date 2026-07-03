import { processSteps } from "../data/content";
import SectionHeading from "./ui/SectionHeading";
import Reveal from "./ui/Reveal";

export default function HowWeWork() {
  return (
    <section id="process" className="px-5 py-24 sm:px-8 md:py-32">
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          eyebrow="How We Work"
          title={
            <>
              A clear path from{" "}
              <span className="text-gradient-accent">idea to launch.</span>
            </>
          }
          description="Our proven 9-step process keeps every project organized, transparent and on schedule."
        />

        <div className="relative mt-16">
          {/* connecting line */}
          <div className="absolute left-[27px] top-6 h-[calc(100%-3rem)] w-px bg-gradient-to-b from-[#00e5ff] via-[#7c3aed] to-[#00ffa3] md:left-1/2 md:-translate-x-1/2" />

          <div className="space-y-6">
            {processSteps.map((p, i) => {
              const left = i % 2 === 0;
              return (
                <Reveal key={p.step} direction={left ? "left" : "right"}>
                  <div className="relative grid grid-cols-[auto_1fr] items-center gap-6 md:grid-cols-[1fr_auto_1fr]">
                    {/* node */}
                    <span className="relative z-10 col-start-1 row-start-1 grid h-14 w-14 place-items-center rounded-full bg-base ring-2 ring-[#00e5ff]/50 shadow-[0_0_20px_rgba(0,229,255,0.3)] md:col-start-2">
                      <span className="font-display text-lg font-bold text-gradient">
                        {p.step}
                      </span>
                    </span>

                    {/* card */}
                    <div
                      className={`ml-3 flex-1 glass glow-hover rounded-2xl p-6 md:ml-0 md:w-full ${
                        left
                          ? "md:col-start-1 md:mr-12 md:text-right"
                          : "md:col-start-3 md:ml-12"
                      }`}
                    >
                      <h3 className="font-display text-lg font-bold text-white">
                        {p.title}
                      </h3>
                      <p
                        className={`mt-2 text-sm leading-relaxed text-slate-400 ${
                          left ? "md:ml-auto" : ""
                        } max-w-md`}
                      >
                        {p.text}
                      </p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
