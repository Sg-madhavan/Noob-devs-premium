import { trustedLogos } from "../data/content";

export default function TrustedBy() {
  const loop = [...trustedLogos, ...trustedLogos];
  return (
    <section className="border-y border-white/5 bg-white/[0.02] py-12">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <p className="text-center text-xs font-semibold uppercase tracking-[0.22em] text-slate-500">
          Trusted by teams at innovative companies
        </p>
        <div className="relative mt-8 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
          <div className="flex w-max animate-marquee items-center gap-14">
            {loop.map((name, i) => (
              <span
                key={`${name}-${i}`}
                className="select-none whitespace-nowrap font-display text-2xl font-bold tracking-tight text-slate-500 transition-colors hover:text-white"
              >
                {name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
