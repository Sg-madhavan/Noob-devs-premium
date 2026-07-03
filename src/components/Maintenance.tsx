import { maintenanceServices } from "../data/content";
import SectionHeading from "./ui/SectionHeading";
import Reveal from "./ui/Reveal";

export default function Maintenance() {
  return (
    <section id="maintenance" className="px-5 py-24 sm:px-8 md:py-32">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Website Maintenance"
          title={
            <>
              We&apos;ve got your back for{" "}
              <span className="text-gradient-accent">a full year.</span>
            </>
          }
          description="Every project includes twelve months of complimentary maintenance, so your website stays secure, fast and reliable long after launch."
        />

        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {maintenanceServices.map((service, i) => {
            const Icon = service.icon;
            return (
              <Reveal key={service.title} delay={(i % 5) * 0.06}>
                <div className="gradient-border glow-hover group h-full p-6">
                  <span className="inline-grid h-11 w-11 place-items-center rounded-xl bg-white/5 text-accent-mint">
                    <Icon className="h-5 w-5" strokeWidth={1.75} />
                  </span>
                  <h4 className="mt-4 font-semibold text-white">{service.title}</h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                    {service.text}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* Highlighted message */}
        <Reveal>
          <div className="relative mt-10 overflow-hidden rounded-3xl border border-[#00e5ff]/30 bg-gradient-to-r from-[#00e5ff]/[0.12] via-[#7c3aed]/[0.12] to-[#00ffa3]/[0.12] p-8 text-center sm:p-12">
            <div className="absolute inset-0 grid-bg opacity-20" />
            <p className="relative font-display text-xl font-bold leading-relaxed text-white sm:text-2xl">
              Your website remains secure, optimized and supported for an entire
              year <span className="text-gradient-accent">after deployment.</span>
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
