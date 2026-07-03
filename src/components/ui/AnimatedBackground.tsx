import { motion } from "framer-motion";

/**
 * Layered animated background: grid lines, gradient light blobs,
 * floating orbs and drifting particles. Purely decorative.
 */
export default function AnimatedBackground() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-base"
    >
      {/* Animated grid */}
      <div className="grid-bg absolute inset-0 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_0%,#000_55%,transparent_100%)]" />

      {/* Gradient light blobs */}
      <div className="absolute -top-32 -left-24 h-[34rem] w-[34rem] rounded-full bg-accent-cyan/20 blur-[140px] animate-float-slow" />
      <div className="absolute top-10 right-[-8rem] h-[30rem] w-[30rem] rounded-full bg-accent-violet/25 blur-[150px] animate-float" />
      <div className="absolute top-1/2 left-1/2 h-[26rem] w-[26rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent-mint/10 blur-[160px] animate-pulse-glow" />

      {/* Floating orbs */}
      <motion.div
        className="absolute top-24 left-[12%] h-3 w-3 rounded-full bg-accent-cyan shadow-[0_0_20px_4px_rgba(0,229,255,0.6)]"
        animate={{ y: [0, -26, 0], opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute top-40 right-[18%] h-2.5 w-2.5 rounded-full bg-accent-mint shadow-[0_0_18px_4px_rgba(0,255,163,0.55)]"
        animate={{ y: [0, 30, 0], opacity: [0.4, 1, 0.4] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-40 left-[20%] h-2 w-2 rounded-full bg-accent-violet shadow-[0_0_18px_4px_rgba(124,58,237,0.6)]"
        animate={{ y: [0, -20, 0], opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_45%,rgba(13,17,23,0.85)_100%)]" />
    </div>
  );
}
