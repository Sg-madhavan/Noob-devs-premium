import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Calculator, Check, Sparkles } from "lucide-react";
import SectionHeading from "./ui/SectionHeading";
import Reveal from "./ui/Reveal";

type Option = { value: string; label: string; price?: number };
type Selected = Record<string, string>;

const groups: { key: string; label: string; options: Option[] }[] = [
  {
    key: "type",
    label: "Website Type",
    options: [
      { value: "personal", label: "Personal Website", price: 9999 },
      { value: "portfolio", label: "Portfolio", price: 14999 },
      { value: "landing", label: "Landing Page", price: 9999 },
      { value: "business", label: "Business Website", price: 24999 },
      { value: "ecommerce", label: "E-Commerce", price: 44999 },
      { value: "dashboard", label: "Dashboard", price: 39999 },
    ],
  },
  {
    key: "pages",
    label: "Number of Pages",
    options: [
      { value: "5", label: "5", price: 0 },
      { value: "10", label: "10", price: 5000 },
      { value: "20", label: "20", price: 12000 },
      { value: "custom", label: "Custom", price: 20000 },
    ],
  },
  {
    key: "frontend",
    label: "Frontend",
    options: [
      { value: "html", label: "HTML/CSS", price: 0 },
      { value: "react", label: "React", price: 9000 },
      { value: "next", label: "Next.js", price: 14000 },
    ],
  },
  {
    key: "backend",
    label: "Backend",
    options: [
      { value: "none", label: "None", price: 0 },
      { value: "node", label: "Node.js", price: 12000 },
      { value: "python", label: "Python", price: 12000 },
      { value: "django", label: "Django", price: 16000 },
      { value: "fastapi", label: "FastAPI", price: 16000 },
    ],
  },
  {
    key: "database",
    label: "Database",
    options: [
      { value: "none", label: "None", price: 0 },
      { value: "mysql", label: "MySQL", price: 5000 },
      { value: "postgres", label: "PostgreSQL", price: 6000 },
      { value: "mongo", label: "MongoDB", price: 6000 },
      { value: "firebase", label: "Firebase", price: 7000 },
    ],
  },
];

const toggles: { key: string; label: string; price: number }[] = [
  { key: "auth", label: "Authentication", price: 6000 },
  { key: "admin", label: "Admin Dashboard", price: 10000 },
  { key: "payment", label: "Payment Gateway", price: 6000 },
  { key: "blog", label: "Blog System", price: 5000 },
  { key: "booking", label: "Booking System", price: 6000 },
  { key: "api", label: "API Integration", price: 5000 },
  { key: "analytics", label: "Analytics Dashboard", price: 8000 },
];

const maintenanceOptions: Option[] = [
  { value: "1", label: "1 Year (Included)", price: 0 },
  { value: "2", label: "2 Years", price: 2500 },
  { value: "3", label: "3 Years", price: 5000 },
];

const fmt = (n: number) =>
  n >= 100000
    ? `₹${(n / 1000).toLocaleString("en-IN")}k`
    : `₹${n.toLocaleString("en-IN")}`;

export default function CostEstimator() {
  const [selected, setSelected] = useState<Selected>({
    type: "business",
    pages: "10",
    frontend: "next",
    backend: "node",
    database: "postgres",
    maintenance: "1",
  });
  const [togglesOn, setTogglesOn] = useState<Record<string, boolean>>({
    auth: true,
    admin: false,
    payment: false,
    blog: false,
    booking: false,
    api: false,
    analytics: false,
  });

  const update = (key: string, value: string) =>
    setSelected((s) => ({ ...s, [key]: value }));
  const toggle = (key: string) =>
    setTogglesOn((s) => ({ ...s, [key]: !s[key] }));

  const { cost, weeks, recommended } = useMemo(() => {
    let total = 0;
    let weekPoints = 1;

    groups.forEach((g) => {
      const opt = g.options.find((o) => o.value === selected[g.key]);
      if (opt?.price) total += opt.price;
      if (g.key === "type" && opt) weekPoints += 1;
      if (g.key === "pages" && opt?.value === "custom") weekPoints += 1.5;
      if (g.key === "backend" && opt && opt.value !== "none") weekPoints += 1.5;
      if (g.key === "database" && opt && opt.value !== "none") weekPoints += 0.5;
    });

    toggles.forEach((t) => {
      if (togglesOn[t.key]) {
        total += t.price;
        weekPoints += 0.5;
      }
    });

    const maint = maintenanceOptions.find((m) => m.value === selected.maintenance);
    if (maint?.price) total += maint.price;

    if (total < 18000) weekPoints = Math.max(weekPoints, 1.5);
    const totalWeeks = Math.min(10, Math.round(weekPoints + 1));

    let plan = "Basic";
    if (total >= 50000) plan = "Advanced";
    else if (total >= 22000) plan = "Intermediate";

    return { cost: total, weeks: totalWeeks, recommended: plan };
  }, [selected, togglesOn]);

  return (
    <section id="estimator" className="px-5 py-24 sm:px-8 md:py-32">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Project Cost Estimator"
          title={
            <>
              Estimate your project{" "}
              <span className="text-gradient-accent">in seconds.</span>
            </>
          }
          description="Customize your requirements and watch your estimated cost, delivery time and recommended package update live."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-[1.6fr_1fr]">
          {/* Options */}
          <Reveal direction="right" className="gradient-border rounded-3xl p-6 sm:p-8">
            <div className="space-y-7">
              {groups.map((g) => (
                <div key={g.key}>
                  <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-slate-400">
                    {g.label}
                  </p>
                  <div className="flex flex-wrap gap-2.5">
                    {g.options.map((o) => {
                      const active = selected[g.key] === o.value;
                      return (
                        <button
                          key={o.value}
                          onClick={() => update(g.key, o.value)}
                          className={`rounded-xl border px-4 py-2.5 text-sm font-medium transition-all ${
                            active
                              ? "border-[#00e5ff]/50 bg-[#00e5ff]/15 text-white shadow-[0_0_20px_rgba(0,229,255,0.25)]"
                              : "border-white/10 bg-white/5 text-slate-300 hover:border-white/25 hover:text-white"
                          }`}
                        >
                          {o.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}

              {/* Toggles */}
              <div>
                <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-slate-400">
                  Extra Features
                </p>
                <div className="grid gap-2.5 sm:grid-cols-2">
                  {toggles.map((t) => {
                    const on = togglesOn[t.key];
                    return (
                      <button
                        key={t.key}
                        onClick={() => toggle(t.key)}
                        className={`flex items-center justify-between gap-3 rounded-xl border px-4 py-2.5 text-sm font-medium transition-all ${
                          on
                            ? "border-[#7c3aed]/50 bg-[#7c3aed]/15 text-white"
                            : "border-white/10 bg-white/5 text-slate-300 hover:border-white/25 hover:text-white"
                        }`}
                      >
                        <span className="flex items-center gap-2">
                          <span
                            className={`grid h-4 w-4 place-items-center rounded border ${
                              on ? "border-accent-mint bg-accent-mint text-night" : "border-white/30"
                            }`}
                          >
                            {on && <Check className="h-3 w-3" strokeWidth={3.5} />}
                          </span>
                          {t.label}
                        </span>
                        <span className="text-xs text-slate-500">+{fmt(t.price)}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Maintenance */}
              <div>
                <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-slate-400">
                  Maintenance
                </p>
                <div className="flex flex-wrap gap-2.5">
                  {maintenanceOptions.map((m) => {
                    const active = selected.maintenance === m.value;
                    return (
                      <button
                        key={m.value}
                        onClick={() => update("maintenance", m.value)}
                        className={`rounded-xl border px-4 py-2.5 text-sm font-medium transition-all ${
                          active
                            ? "border-[#00ffa3]/50 bg-[#00ffa3]/15 text-white"
                            : "border-white/10 bg-white/5 text-slate-300 hover:border-white/25 hover:text-white"
                        }`}
                      >
                        {m.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </Reveal>

          {/* Summary */}
          <Reveal direction="left" delay={0.1}>
            <div className="sticky top-28 space-y-5">
              <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-surface p-7">
                <div className="pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full bg-[#7c3aed]/25 blur-3xl" />
                <div className="flex items-center gap-2 text-accent-cyan">
                  <Calculator className="h-5 w-5" />
                  <span className="text-sm font-semibold uppercase tracking-wide">
                    Estimated Cost
                  </span>
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={cost}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -14 }}
                    transition={{ duration: 0.35 }}
                    className="mt-3 font-display text-4xl font-extrabold text-gradient sm:text-5xl"
                  >
                    {fmt(cost)}
                  </motion.div>
                </AnimatePresence>
                <p className="mt-1 text-xs text-slate-500">Approximate, one-time project estimate</p>

                <div className="mt-6 grid grid-cols-2 gap-3">
                  <div className="rounded-xl border border-white/10 bg-white/5 p-4">
                    <p className="text-xs text-slate-400">Delivery Time</p>
                    <p className="mt-1 font-display text-xl font-bold text-white">
                      ~{weeks} Weeks
                    </p>
                  </div>
                  <div className="rounded-xl border border-white/10 bg-white/5 p-4">
                    <p className="text-xs text-slate-400">Recommended</p>
                    <p className="mt-1 font-display text-xl font-bold text-white">
                      {recommended}
                    </p>
                  </div>
                </div>

                <a
                  href="#contact"
                  className="group mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#00e5ff] to-[#7c3aed] px-6 py-3.5 text-sm font-semibold text-night shadow-[0_0_30px_rgba(0,229,255,0.4)] transition-transform hover:scale-[1.02]"
                >
                  Request Free Consultation
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
              </div>

              <div className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                <Sparkles className="mt-0.5 h-5 w-5 shrink-0 text-accent-mint" />
                <p className="text-xs leading-relaxed text-slate-400">
                  This calculator provides an approximate estimate. Final pricing
                  depends on project complexity and custom requirements.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
