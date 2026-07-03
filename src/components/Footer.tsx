import { Code2, Users, Camera, Mail, Phone, Terminal } from "lucide-react";
import { navLinks } from "../data/content";

const footerLinks = navLinks;

const socials = [
  { icon: Code2, label: "GitHub", href: "#" },
  { icon: Users, label: "LinkedIn", href: "#" },
  { icon: Camera, label: "Instagram", href: "#" },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/10 px-5 pt-16 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 pb-12 md:grid-cols-[1.4fr_1fr_1fr]">
          {/* Brand */}
          <div>
            <a href="#top" className="flex items-center gap-2.5">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-[#00e5ff] to-[#7c3aed] shadow-[0_0_22px_rgba(0,229,255,0.5)]">
                <Terminal className="h-5 w-5 text-base" strokeWidth={2.5} />
              </span>
              <span className="font-display text-lg font-bold text-white">
                Noob<span className="text-accent-cyan">-</span>Devs
              </span>
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
              A premium software development agency building scalable digital
              solutions that help businesses grow online. UI/UX, full-stack
              development, deployment and one year of free hosting & maintenance.
            </p>

            <div className="mt-6 flex gap-3">
              {socials.map((s) => {
                const Icon = s.icon;
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    aria-label={s.label}
                    className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/5 text-slate-300 transition-all hover:-translate-y-1 hover:border-[#00e5ff]/40 hover:text-accent-cyan"
                  >
                    <Icon className="h-5 w-5" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="font-display text-sm font-bold uppercase tracking-wide text-white">
              Quick Links
            </h4>
            <ul className="mt-5 space-y-3">
              {footerLinks.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="text-sm text-slate-400 transition-colors hover:text-accent-cyan"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display text-sm font-bold uppercase tracking-wide text-white">
              Get in Touch
            </h4>
            <ul className="mt-5 space-y-3 text-sm text-slate-400">
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-accent-cyan" /> hello@noob-devs.com
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-accent-cyan" /> +91 90000 00000
              </li>
              <li className="flex items-center gap-3">
                <Users className="h-4 w-4 text-accent-cyan" /> linkedin.com/company/noob-devs
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 py-7 text-sm text-slate-500 sm:flex-row">
          <p>© 2026 Noob-Devs. All Rights Reserved.</p>
          <p className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-accent-mint shadow-[0_0_10px_2px_rgba(0,255,163,0.7)]" />
            All systems operational
          </p>
        </div>
      </div>
    </footer>
  );
}
