import { useState } from "react";
import {
  Phone, Mail, MapPin, CalendarClock, Send, CheckCircle2,
} from "lucide-react";
import { projectTypes, budgetOptions } from "../data/content";
import SectionHeading from "./ui/SectionHeading";
import Reveal from "./ui/Reveal";

export default function Contact() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <section id="contact" className="px-5 py-24 sm:px-8 md:py-32">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Contact"
          title={
            <>
              Let&apos;s build something{" "}
              <span className="text-gradient-accent">extraordinary.</span>
            </>
          }
          description="Tell us about your project and we'll get back within 24 hours with a tailored plan and quote."
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          {/* Info panel */}
          <Reveal direction="right" className="relative">
            <div className="gradient-border h-full overflow-hidden rounded-3xl p-8">
              <div className="pointer-events-none absolute -right-20 -top-20 h-52 w-52 rounded-full bg-[#00e5ff]/20 blur-3xl" />
              <div className="pointer-events-none absolute -bottom-20 -left-20 h-52 w-52 rounded-full bg-[#7c3aed]/20 blur-3xl" />
              <div className="relative">
                <h3 className="font-display text-2xl font-bold text-white">
                  Start your project today
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-400">
                  Book a free consultation or send us your requirements — no
                  obligation, just a conversation about how we can help.
                </p>

                <div className="mt-8 space-y-4">
                  {[
                    { icon: Mail, title: "Email", value: "hello@noob-devs.com" },
                    { icon: Phone, title: "Phone", value: "+91 90000 00000" },
                    { icon: MapPin, title: "Location", value: "Kochi, Kerala, India" },
                    { icon: CalendarClock, title: "Response", value: "Within 24 hours" },
                  ].map((c) => {
                    const Icon = c.icon;
                    return (
                      <div key={c.title} className="flex items-center gap-4">
                        <span className="grid h-11 w-11 place-items-center rounded-xl bg-white/5 text-accent-cyan ring-1 ring-white/10">
                          <Icon className="h-5 w-5" />
                        </span>
                        <div>
                          <p className="text-xs text-slate-500">{c.title}</p>
                          <p className="font-medium text-white">{c.value}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-8 rounded-2xl border border-[#00ffa3]/20 bg-[#00ffa3]/[0.06] p-5">
                  <p className="text-sm leading-relaxed text-slate-300">
                    🎁 Every inquiry includes a{" "}
                    <span className="font-semibold text-accent-mint">
                      free 30-minute strategy call
                    </span>{" "}
                    and a no-obligation project roadmap.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Form */}
          <Reveal direction="left" delay={0.1}>
            <form
              onSubmit={handleSubmit}
              className="grid gap-5 rounded-3xl border border-white/10 bg-surface/60 p-6 sm:p-8 sm:grid-cols-2"
            >
              <Field label="Name" placeholder="Jane Doe" required />
              <Field label="Email" type="email" placeholder="jane@company.com" required />
              <Field label="Phone" type="tel" placeholder="+91 90000 00000" />
              <Field label="Business Name" placeholder="Acme Inc." />

              <SelectField label="Project Type" options={projectTypes} />
              <SelectField label="Budget" options={budgetOptions} />

              <div className="sm:col-span-2">
                <label className="mb-2 block text-sm font-medium text-slate-300">
                  Message
                </label>
                <textarea
                  required
                  rows={4}
                  placeholder="Tell us about your project, goals and any specific features..."
                  className="w-full rounded-xl border border-white/10 bg-base/60 px-4 py-3 text-sm text-white placeholder:text-slate-600 outline-none transition-colors focus:border-[#00e5ff]/60 focus:ring-2 focus:ring-[#00e5ff]/20"
                />
              </div>

              <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center">
                <button
                  type="submit"
                  className="group inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#00e5ff] to-[#7c3aed] px-7 py-3.5 text-sm font-semibold text-night shadow-[0_0_30px_rgba(0,229,255,0.4)] transition-transform hover:scale-[1.02]"
                >
                  {sent ? (
                    <>
                      <CheckCircle2 className="h-4 w-4" /> Sent!
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" /> Send Inquiry
                    </>
                  )}
                </button>
                <button
                  type="button"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
                >
                  <CalendarClock className="h-4 w-4 text-accent-cyan" />
                  Book Free Consultation
                </button>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Field({
  label, type = "text", placeholder, required,
}: { label: string; type?: string; placeholder?: string; required?: boolean }) {
  return (
    <div>
      <label className="mb-2 block text-sm font-medium text-slate-300">
        {label} {required && <span className="text-accent-cyan">*</span>}
      </label>
      <input
        type={type}
        required={required}
        placeholder={placeholder}
        className="w-full rounded-xl border border-white/10 bg-base/60 px-4 py-3 text-sm text-white placeholder:text-slate-600 outline-none transition-colors focus:border-[#00e5ff]/60 focus:ring-2 focus:ring-[#00e5ff]/20"
      />
    </div>
  );
}

function SelectField({
  label, options,
}: { label: string; options: string[] }) {
  return (
    <div>
      <label className="mb-2 block text-sm font-medium text-slate-300">{label}</label>
      <select className="w-full appearance-none rounded-xl border border-white/10 bg-base/60 px-4 py-3 text-sm text-white outline-none transition-colors focus:border-[#00e5ff]/60 focus:ring-2 focus:ring-[#00e5ff]/20">
        {options.map((o) => (
          <option key={o} className="bg-surface text-white">
            {o}
          </option>
        ))}
      </select>
    </div>
  );
}
