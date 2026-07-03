import { Target, Eye, Heart } from "lucide-react";
import { values } from "../data/content";
import SectionHeading from "./ui/SectionHeading";
import Reveal from "./ui/Reveal";

export default function About() {
  return (
    <section id="about" className="px-5 py-24 sm:px-8 md:py-32">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="About Us"
          title={
            <>
              We don&apos;t just build websites.
              <br className="hidden sm:block" /> We build{" "}
              <span className="text-gradient-accent">scalable digital solutions.</span>
            </>
          }
          description="Noob-Devs is a passionate team of designers and developers helping businesses, startups, students and individuals launch high-quality products that grow online."
        />

        {/* Mission / Vision */}
        <div className="mt-14 grid gap-6 md:grid-cols-2">
          <Reveal className="gradient-border glow-hover p-8" direction="left">
            <div className="mb-5 grid h-12 w-12 place-items-center rounded-xl bg-[#00e5ff]/15 text-accent-cyan">
              <Target className="h-6 w-6" />
            </div>
            <h3 className="font-display text-xl font-bold text-white">Our Mission</h3>
            <p className="mt-3 leading-relaxed text-slate-400">
              To craft high-quality, scalable websites and applications that help
              businesses of every size establish a powerful and lasting presence online.
            </p>
          </Reveal>
          <Reveal className="gradient-border glow-hover p-8" direction="right" delay={0.1}>
            <div className="mb-5 grid h-12 w-12 place-items-center rounded-xl bg-[#7c3aed]/15 text-[#a78bfa]">
              <Eye className="h-6 w-6" />
            </div>
            <h3 className="font-display text-xl font-bold text-white">Our Vision</h3>
            <p className="mt-3 leading-relaxed text-slate-400">
              To become the most trusted development partner for ambitious brands —
              delivering premium digital products that are fast, secure and future-ready.
            </p>
          </Reveal>
        </div>

        {/* Values */}
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((v, i) => (
            <Reveal key={v.title} delay={i * 0.08}>
              <div className="group glass glow-hover h-full rounded-2xl p-7">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-white/5 text-accent-mint transition-colors group-hover:bg-[#00ffa3]/15">
                  <Heart className="h-5 w-5" />
                </span>
                <h4 className="mt-5 font-display text-lg font-bold text-white">
                  {v.title}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">{v.text}</p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Stat strip */}
        <Reveal>
          <div className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/5 md:grid-cols-4">
            {[
              { n: "120+", l: "Projects Delivered" },
              { n: "95+", l: "Happy Clients" },
              { n: "14 Days", l: "Avg. Delivery" },
              { n: "30+", l: "Technologies" },
            ].map((s) => (
              <div key={s.l} className="bg-base/60 p-7 text-center">
                <div className="font-display text-3xl font-bold text-gradient">{s.n}</div>
                <div className="mt-1 text-sm text-slate-400">{s.l}</div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
