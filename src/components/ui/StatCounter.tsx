import { useEffect, useState } from "react";
import { useReveal, usePrefersReducedMotion } from "../../hooks/useReveal";

interface StatCounterProps {
  value: number;
  label: string;
  prefix?: string;
  suffix?: string;
}

export default function StatCounter({ value, label, prefix = "", suffix = "" }: StatCounterProps) {
  const { ref, isVisible } = useReveal<HTMLDivElement>();
  const reducedMotion = usePrefersReducedMotion();
  const [display, setDisplay] = useState(reducedMotion ? value : 0);

  useEffect(() => {
    if (!isVisible) return;
    if (reducedMotion) {
      setDisplay(value);
      return;
    }

    const duration = 1400;
    const start = performance.now();

    let frame: number;
    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * value));
      if (progress < 1) {
        frame = requestAnimationFrame(tick);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [isVisible, reducedMotion, value]);

  return (
    <div className="stat" ref={ref}>
      <div className="stat__value">
        {prefix}
        {display.toLocaleString()}
        {suffix}
      </div>
      <div className="stat__label">{label}</div>
    </div>
  );
}
