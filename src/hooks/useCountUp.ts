import { useEffect, useRef, useState } from "react";
import { animate } from "framer-motion";

interface Options {
  duration?: number;
  decimals?: number;
  suffix?: string;
}

/** Animates a number from 0 to `target` when it scrolls into view. */
export function useCountUp(target: number, options: Options = {}) {
  const { duration = 2, decimals = 0 } = options;
  const ref = useRef<HTMLSpanElement | null>(null);
  const [value, setValue] = useState(0);
  const started = useRef(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !started.current) {
            started.current = true;
            const controls = animate(0, target, {
              duration,
              ease: [0.22, 1, 0.36, 1],
              onUpdate: (latest) => setValue(latest),
            });
            return () => controls.stop();
          }
        });
      },
      { threshold: 0.4 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [target, duration]);

  const display =
    value >= target
      ? target.toLocaleString("en-US", {
          minimumFractionDigits: decimals,
          maximumFractionDigits: decimals,
        })
      : value.toLocaleString("en-US", {
          minimumFractionDigits: decimals,
          maximumFractionDigits: decimals,
        });

  return { ref, display };
}
