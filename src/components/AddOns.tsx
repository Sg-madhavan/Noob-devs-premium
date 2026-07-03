import { Plus } from "lucide-react";
import { addOns } from "../data/content";
import SectionHeading from "./ui/SectionHeading";
import Reveal from "./ui/Reveal";

export default function AddOns() {
  return (
    <section id="add-ons" className="px-5 py-24 sm:px-8 md:py-32">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Optional Add-On Services"
          title={
            <>
              Scale up with{" "}
              <span className="text-gradient-accent">powerful add-ons.</span>
            </>
          }
          description="Enhance your project with premium extras — available individually, whenever your business needs them."
        />

        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {addOns.map((addon, i) => (
            <Reveal key={addon.title} delay={(i % 4) * 0.07}>
              <div className="group glass glow-hover relative h-full overflow-hidden rounded-2xl p-6">
                <div className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-[#7c3aed]/15 blur-2xl transition-opacity duration-300 group-hover:opacity-100" />
                <div className="relative flex h-full flex-col">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-white/5 text-accent-cyan">
                    <Plus className="h-4 w-4" strokeWidth={2.5} />
                  </span>
                  <h3 className="mt-4 font-semibold leading-snug text-white">
                    {addon.title}
                  </h3>
                  <div className="mt-auto pt-5">
                    <div className="flex items-baseline gap-1">
                      <span className="font-display text-2xl font-bold text-gradient">
                        {addon.price}
                      </span>
                    </div>
                    <span className="text-xs text-slate-500">{addon.unit}</span>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
