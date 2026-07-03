import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { testimonials } from "../data/content";
import SectionHeading from "./ui/SectionHeading";

export default function Testimonials() {
  return (
    <section id="testimonials" className="px-5 py-24 sm:px-8 md:py-32">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Testimonials"
          title={
            <>
              Loved by clients{" "}
              <span className="text-gradient-accent">who came back.</span>
            </>
          }
          description="Don't just take our word for it — here's what founders and teams say about working with Noob-Devs."
        />

        <div className="mt-16 columns-1 gap-6 md:columns-2 lg:columns-3 [&>*]:mb-6">
          {testimonials.map((t, i) => (
            <motion.figure
              key={t.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="break-inside-avoid glass glow-hover rounded-2xl p-7"
            >
              <div className="flex items-center justify-between">
                <div className="flex gap-0.5">
                  {Array.from({ length: 5 }).map((_, s) => (
                    <Star
                      key={s}
                      className="h-4 w-4 fill-accent-mint text-accent-mint"
                    />
                  ))}
                </div>
                <Quote className="h-8 w-8 text-white/10" />
              </div>
              <blockquote className="mt-4 text-sm leading-relaxed text-slate-300">
                “{t.quote}”
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3 border-t border-white/10 pt-5">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-gradient-to-br from-[#00e5ff]/40 to-[#7c3aed]/40 font-display text-sm font-bold text-white">
                  {t.initials}
                </span>
                <div>
                  <div className="font-semibold text-white">{t.name}</div>
                  <div className="text-xs text-slate-400">
                    {t.role}, {t.company}
                  </div>
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
