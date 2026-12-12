import { useEffect, useState, type ReactNode } from "react";
import { motion } from "motion/react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface CoverflowProps<T> {
  items: T[];
  getKey: (item: T) => string;
  render: (item: T, active: boolean) => ReactNode;
  label: string;
  height?: string;
  cardClass?: string;
  interval?: number;
  externalPaused?: boolean;
  onActiveClick?: (item: T) => void;
}

export function Coverflow<T>({
  items,
  getKey,
  render,
  label,
  height = "h-[360px]",
  cardClass = "w-[78vw] max-w-[460px]",
  interval = 4200,
  externalPaused = false,
  onActiveClick,
}: CoverflowProps<T>) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const total = items.length;

  useEffect(() => {
    if (total <= 1 || paused || externalPaused) return;
    const id = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % total);
    }, interval);
    return () => window.clearInterval(id);
  }, [total, paused, externalPaused, interval]);

  if (total === 0) return null;

  const go = (delta: number) => {
    setIndex((prev) => (prev + delta + total) % total);
  };

  return (
    <div
      className="relative mx-auto max-w-7xl px-4 select-none"
      aria-label={label}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div
        className={`relative flex items-center justify-center overflow-hidden ${height}`}
        style={{ perspective: "1200px" }}
      >
        {items.map((item, i) => {
          let offset = i - index;
          if (offset > total / 2) offset -= total;
          if (offset < -total / 2) offset += total;

          const abs = Math.abs(offset);
          const active = offset === 0;
          const visible = abs <= 2;

          return (
            <motion.div
              key={getKey(item)}
              onClick={() => {
                if (active && onActiveClick) {
                  onActiveClick(item);
                } else {
                  setIndex(i);
                }
              }}
              animate={{
                x: `${offset * 62}%`,
                scale: active ? 1 : Math.max(0.76, 1 - abs * 0.14),
                rotateY: offset * -18,
                opacity: visible ? (active ? 1 : Math.max(0.42, 1 - abs * 0.28)) : 0,
                zIndex: 20 - abs,
              }}
              transition={{ type: "spring", stiffness: 300, damping: 28 }}
              style={{ transformStyle: "preserve-3d" }}
              className={`absolute cursor-pointer ${cardClass} ${
                visible ? "pointer-events-auto" : "pointer-events-none"
              }`}
            >
              {render(item, active)}
            </motion.div>
          );
        })}
      </div>

      <div className="mt-6 flex items-center justify-center gap-4">
        <button
          type="button"
          onClick={() => go(-1)}
          aria-label={`Previous ${label}`}
          className="grid size-10 place-items-center rounded-full border border-border bg-card text-foreground shadow-soft transition-colors hover:border-primary hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          <ChevronLeft className="size-5" />
        </button>

        <div className="flex items-center gap-2">
          {items.map((item, i) => (
            <button
              key={getKey(item)}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Show ${label} ${i + 1}`}
              className={`h-2 rounded-full transition-all ${
                i === index ? "w-7 bg-primary" : "w-2 bg-border hover:bg-primary/40"
              }`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={() => go(1)}
          aria-label={`Next ${label}`}
          className="grid size-10 place-items-center rounded-full border border-border bg-card text-foreground shadow-soft transition-colors hover:border-primary hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          <ChevronRight className="size-5" />
        </button>
      </div>
    </div>
  );
}
