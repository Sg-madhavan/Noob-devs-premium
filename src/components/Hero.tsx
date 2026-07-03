import { motion } from "framer-motion";
import { ArrowRight, Play, Sparkles, Star } from "lucide-react";

const floatingSnippets = [
  { label: "React.tsx", lang: "TSX", code: "const [state, set] = useState()", color: "#00e5ff", pos: "left-[2%] top-[22%]" },
  { label: "api.route.ts", lang: "API", code: "export async function GET() {...}", color: "#7c3aed", pos: "right-[1%] top-[30%]" },
  { label: "schema.sql", lang: "SQL", code: "CREATE TABLE users (...)", color: "#00ffa3", pos: "right-[6%] bottom-[14%]" },
];

export default function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden px-5 pb-20 pt-36 sm:px-8 md:pt-44"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[1.05fr_1fr]">
        {/* Left: copy */}
        <div className="relative z-10">
          <motion.span
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-slate-300"
          >
            <Sparkles className="h-3.5 w-3.5 text-accent-cyan" />
            Premium Software Development Agency
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.05 }}
            className="mt-6 font-display text-4xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-5xl md:text-6xl"
          >
            Building Websites That{" "}
            <span className="text-gradient-accent">Grow Your Business.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.12 }}
            className="mt-6 max-w-xl text-lg leading-relaxed text-slate-400"
          >
            From beautiful landing pages to full-stack web applications,
            Noob-Devs transforms your ideas into powerful digital products.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.18 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#00e5ff] to-[#7c3aed] px-7 py-3.5 text-sm font-semibold text-night shadow-[0_0_30px_rgba(0,229,255,0.4)] transition-all hover:scale-105"
            >
              Get Started
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#portfolio"
              className="group inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
            >
              <Play className="h-4 w-4 text-accent-cyan" />
              View Portfolio
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-10 flex items-center gap-5"
          >
            <div className="flex -space-x-3">
              {["#00e5ff", "#7c3aed", "#00ffa3", "#f59e0b"].map((c) => (
                <span
                  key={c}
                  className="h-10 w-10 rounded-full border-2 border-base"
                  style={{ background: `linear-gradient(135deg, ${c}, #161b22)` }}
                />
              ))}
            </div>
            <div className="text-sm text-slate-400">
              <div className="flex items-center gap-1 font-semibold text-white">
                4.9 <Star className="h-4 w-4 fill-accent-mint text-accent-mint" />
                <span className="text-slate-500">·</span> 95+ happy clients
              </div>
              <span>Trusted by startups & businesses worldwide</span>
            </div>
          </motion.div>
        </div>

        {/* Right: animated laptop mockup */}
        <div className="relative flex items-center justify-center">
          {/* glow */}
          <div className="absolute h-72 w-72 rounded-full bg-accent-cyan/30 blur-[120px] animate-pulse-glow" />
          <div className="absolute right-4 top-10 h-48 w-48 rounded-full bg-accent-violet/30 blur-[120px] animate-float" />

          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-md"
          >
            {/* Laptop */}
            <div className="relative rounded-2xl border border-white/10 bg-surface p-3 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.8)]">
              <div className="absolute inset-x-4 top-2 flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
              </div>
              {/* screen */}
              <div className="mt-6 overflow-hidden rounded-lg border border-white/10 bg-base">
                {/* browser bar */}
                <div className="flex items-center gap-2 border-b border-white/10 bg-white/5 px-3 py-2">
                  <span className="h-2 w-2 rounded-full bg-slate-600" />
                  <span className="h-2 w-2 rounded-full bg-slate-600" />
                  <div className="ml-2 flex-1 rounded-md bg-white/5 px-2 py-1 text-[10px] text-slate-500">
                    noob-devs.com
                  </div>
                </div>
                {/* preview */}
                <div className="relative h-60 space-y-3 p-4">
                  <div className="flex items-center justify-between">
                    <div className="h-3 w-24 rounded bg-gradient-to-r from-[#00e5ff]/60 to-[#7c3aed]/60" />
                    <div className="flex gap-2">
                      <div className="h-3 w-10 rounded bg-white/10" />
                      <div className="h-3 w-10 rounded bg-white/10" />
                      <div className="h-3 w-10 rounded bg-white/10" />
                    </div>
                  </div>
                  <div className="h-20 rounded-lg bg-gradient-to-br from-[#00e5ff]/15 via-[#7c3aed]/15 to-transparent" />
                  <div className="grid grid-cols-3 gap-3">
                    <div className="h-16 rounded-lg bg-white/5" />
                    <div className="h-16 rounded-lg bg-white/5" />
                    <div className="h-16 rounded-lg bg-white/5" />
                  </div>
                  <div className="absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-base to-transparent" />
                </div>
              </div>
            </div>
            {/* laptop base */}
            <div className="mx-auto h-3 w-[108%] -translate-x-[3.5%] rounded-b-xl bg-gradient-to-b from-slate-700 to-slate-900">
              <div className="mx-auto h-1 w-24 rounded-full bg-slate-950" />
            </div>

            {/* scroll bar indicator */}
            <span className="absolute left-1/2 top-2 h-16 w-px -translate-x-1/2 animate-scroll-bar bg-gradient-to-b from-transparent via-[#00e5ff] to-transparent" />
          </motion.div>

          {/* Floating code snippets */}
          {floatingSnippets.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: [0, -12, 0] }}
              transition={{
                opacity: { duration: 0.6, delay: 0.6 + i * 0.15 },
                y: { duration: 5 + i, repeat: Infinity, ease: "easeInOut" },
              }}
              className={`absolute ${s.pos} hidden rounded-xl border border-white/10 bg-surface/90 px-3 py-2.5 shadow-xl backdrop-blur-md sm:block`}
            >
              <div className="mb-1 flex items-center gap-1.5">
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ background: s.color }}
                />
                <span className="text-[10px] font-semibold text-slate-300">
                  {s.label}
                </span>
                <span className="ml-auto rounded bg-white/10 px-1.5 py-0.5 text-[8px] uppercase tracking-wide text-slate-400">
                  {s.lang}
                </span>
              </div>
              <code className="text-[11px] text-slate-400">{s.code}</code>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
