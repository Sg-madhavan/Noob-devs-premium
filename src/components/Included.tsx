import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { includedFeatures } from "../data/content";
import SectionHeading from "./ui/SectionHeading";

export default function Included() {
  return (
    <section id="included" className="px-5 py-24 sm:px-8 md:py-32">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="What's Included"
          title={
            <>
              Everything, in{" "}
              <span className="text-gradient-accent">every package.</span>
            </>
          }
          description="No hidden add-ons, no surprises. Each plan is packed with premium essentials as standard."
        />

        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {includedFeatures.map((feature, i) => (
            <motion.div
              key={feature}
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45, delay: (i % 4) * 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="group glass glow-hover flex items-start gap-3 rounded-2xl p-5"
            >
              <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#00ffa3]/15 text-accent-mint transition-transform duration-300 group-hover:scale-110">
                <Check className="h-4 w-4" strokeWidth={3} />
              </span>
              <span className="text-sm font-medium text-slate-200">{feature}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
