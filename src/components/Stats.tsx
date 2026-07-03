import { stats } from "../data/content";
import { useCountUp } from "../hooks/useCountUp";
import Reveal from "./ui/Reveal";

function StatCard({ value, suffix, label }: { value: number; suffix: string; label: string }) {
  const { ref, display } = useCountUp(value, { duration: 2 });
  return (
    <div className="gradient-border relative overflow-hidden rounded-2xl p-8 text-center">
      <span
        ref={ref}
        className="block font-display text-4xl font-extrabold text-gradient sm:text-5xl"
      >
        {display}
        {suffix}
      </span>
      <span className="mt-2 block text-sm font-medium text-slate-400">{label}</span>
    </div>
  );
}

export default function Stats() {
  return (
    <section className="px-5 py-20 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="rounded-3xl border border-white/10 bg-gradient-to-b from-white/[0.05] to-transparent p-8 sm:p-12">
          <Reveal>
            <h2 className="text-center font-display text-2xl font-bold text-white sm:text-3xl">
              Results that speak for themselves
            </h2>
          </Reveal>
          <div className="mt-10 grid grid-cols-2 gap-5 lg:grid-cols-5">
            {stats.map((s) => (
              <StatCard key={s.label} value={s.value} suffix={s.suffix} label={s.label} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
