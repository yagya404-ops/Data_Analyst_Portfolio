import { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, animate, motion, useInView } from "motion/react";
import {
  BarChart3,
  Check,
  ChevronLeft,
  ChevronRight,
  Code2,
  Database,
  FileSpreadsheet,
  GitBranch,
  Layers,
  Pause,
  Play,
  ShieldCheck,
  Sparkles,
  Star,
  Table2,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import type { SkillDetailItem, SkillIconKey } from "../data/portfolio";

const SKILL_ICON_MAP: Record<SkillIconKey, LucideIcon> = {
  excel: FileSpreadsheet,
  mis: BarChart3,
  powerbi: BarChart3,
  powerquery: Workflow,
  powerpivot: Layers,
  modeling: GitBranch,
  sql: Database,
  cleaning: ShieldCheck,
  ai: Sparkles,
  python: Code2,
  pandas: Table2,
};

function formatOutOfTen(level: number) {
  const outOfTen = Math.round((level / 10) * 10) / 10;
  return {
    numeric: outOfTen,
    label: outOfTen.toFixed(1).replace(/\.0$/, ""),
  };
}

function CircularGauge({
  level,
  size = 64,
  strokeWidth = 5,
  inView = true,
  active = false,
}: {
  level: number;
  size?: number;
  strokeWidth?: number;
  inView?: boolean;
  active?: boolean;
}) {
  const gradId = useId();
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const targetOffset = circumference * (1 - Math.max(0, Math.min(100, level)) / 100);
  const { label } = formatOutOfTen(level);

  return (
    <div
      className="relative grid shrink-0 place-items-center"
      style={{ width: size, height: size }}
    >
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        className="-rotate-90"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={active ? "#0ea5e9" : "#1d4ed8"} />
            <stop offset="100%" stopColor={active ? "#f59e0b" : "#0ea5e9"} />
          </linearGradient>
        </defs>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="#e2e8f0"
          strokeWidth={strokeWidth}
        />
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={`url(#${gradId})`}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: inView ? targetOffset : circumference }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        />
      </svg>
      <span className="absolute font-mono text-xs font-bold tabular-nums text-navy">
        {label}
      </span>
    </div>
  );
}

function StarRatingRow({
  name,
  level,
  inView,
  delayBase = 0,
}: {
  name: string;
  level: number;
  inView: boolean;
  delayBase?: number;
}) {
  const { numeric: outOfTen, label: formattedTarget } = formatOutOfTen(level);

  return (
    <div
      className="flex items-center gap-1"
      role="img"
      aria-label={`${name}: ${formattedTarget} out of 10 stars`}
    >
      {Array.from({ length: 10 }, (_, starIdx) => {
        const fill = Math.max(0, Math.min(1, outOfTen - starIdx));
        const starDelay = delayBase + starIdx * 0.06;
        return (
          <motion.div
            key={starIdx}
            animate={inView && fill > 0 ? { scale: [1, 1.2, 1] } : { scale: 1 }}
            transition={{
              duration: 0.24,
              delay: inView && fill > 0 ? starDelay : 0,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative size-3.5 shrink-0 sm:size-4"
          >
            <Star className="size-3.5 fill-slate-200 text-slate-200 sm:size-4" />
            {fill > 0 && (
              <motion.div
                initial={{ width: "0%" }}
                animate={{ width: inView ? `${fill * 100}%` : "0%" }}
                transition={{
                  duration: 0.2,
                  delay: inView ? starDelay : 0,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="absolute inset-y-0 left-0 overflow-hidden"
              >
                <Star className="size-3.5 shrink-0 fill-amber-400 text-amber-500 drop-shadow-[0_1px_2px_rgba(245,158,11,0.28)] sm:size-4" />
              </motion.div>
            )}
          </motion.div>
        );
      })}
    </div>
  );
}

function SkillRadialCard({
  skill,
  index,
  selected,
  onSelect,
}: {
  skill: SkillDetailItem;
  index: number;
  selected: boolean;
  onSelect: () => void;
}) {
  const cardRef = useRef<HTMLButtonElement>(null);
  const inView = useInView(cardRef, { once: false, amount: 0.2 });
  const { numeric: outOfTen } = formatOutOfTen(skill.level);
  const [displayScore, setDisplayScore] = useState(0);
  const Icon = SKILL_ICON_MAP[skill.iconKey];

  useEffect(() => {
    if (!inView) {
      setDisplayScore(0);
      return;
    }
    const duration = Math.max(0.55, outOfTen * 0.1);
    const controls = animate(0, outOfTen, {
      duration,
      delay: 0.08 + (index % 3) * 0.04,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => setDisplayScore(Math.round(latest * 10) / 10),
    });
    return () => controls.stop();
  }, [inView, outOfTen, index]);

  const formattedDisplay = inView
    ? (displayScore >= outOfTen ? outOfTen : displayScore)
        .toFixed(1)
        .replace(/\.0$/, "")
    : "0";

  return (
    <button
      ref={cardRef}
      type="button"
      onClick={onSelect}
      className={`group flex h-full w-full flex-col justify-between rounded-2xl border p-5 text-left transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
        selected
          ? "border-primary bg-white shadow-soft ring-2 ring-primary/15"
          : "border-border bg-card shadow-soft hover:border-primary/50"
      }`}
    >
      <div>
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <Icon className="size-3.5 shrink-0 text-primary" />
              <span className="truncate">{skill.category}</span>
            </div>
            <h3 className="mt-1.5 font-display text-lg font-bold leading-snug text-navy group-hover:text-primary transition-colors">
              {skill.name}
            </h3>
            <p className="mt-1 text-xs font-medium text-slate-600 line-clamp-2">
              {skill.subtitle}
            </p>
          </div>
          <CircularGauge
            level={skill.level}
            size={60}
            strokeWidth={5}
            inView={inView}
            active={selected}
          />
        </div>

        <p className="mt-3 text-xs leading-relaxed text-slate-600 line-clamp-2">
          {skill.brief}
        </p>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-border/70 pt-3">
        <StarRatingRow
          name={skill.name}
          level={skill.level}
          inView={inView}
          delayBase={0.08 + (index % 3) * 0.04}
        />
        <span className="font-mono text-xs font-semibold tabular-nums text-navy">
          {formattedDisplay} / 10
        </span>
      </div>
    </button>
  );
}

export function SkillOrbitShowcase({ items }: { items: SkillDetailItem[] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [orbitPaused, setOrbitPaused] = useState(false);
  const [autoAdvance, setAutoAdvance] = useState(true);
  const spotlightRef = useRef<HTMLDivElement>(null);
  const hubInView = useInView(spotlightRef, { once: false, amount: 0.2 });

  const activeSkill = items[activeIndex] ?? items[0];

  useEffect(() => {
    if (!autoAdvance || orbitPaused || items.length <= 1) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % items.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [autoAdvance, orbitPaused, items.length]);

  if (!activeSkill) return null;

  const { label: activeOutOfTen } = formatOutOfTen(activeSkill.level);
  const ActiveIcon = SKILL_ICON_MAP[activeSkill.iconKey];

  const handleSelectIndex = (idx: number, scrollIntoSpotlight = false) => {
    setActiveIndex(idx);
    setAutoAdvance(false);
    if (scrollIntoSpotlight && spotlightRef.current) {
      const rect = spotlightRef.current.getBoundingClientRect();
      if (rect.top < 72 || rect.top > window.innerHeight * 0.7) {
        spotlightRef.current.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
    }
  };

  const stepSkill = (delta: number) => {
    setAutoAdvance(false);
    setActiveIndex((prev) => (prev + delta + items.length) % items.length);
  };

  return (
    <div className="mt-10 space-y-8">
      {/* Interactive Orbital Wheel + Brief Capability Spotlight */}
      <div
        ref={spotlightRef}
        className="grid gap-6 lg:grid-cols-[420px_minmax(0,1fr)] lg:items-stretch"
      >
        {/* Left: Rotating Skill Orbit */}
        <div
          className="flex flex-col justify-between rounded-3xl border border-border bg-card p-5 shadow-soft sm:p-6"
          onMouseEnter={() => setOrbitPaused(true)}
          onMouseLeave={() => setOrbitPaused(false)}
        >
          <div className="flex items-center justify-between gap-2">
            <p className="font-mono text-xs font-medium text-primary">
              Skill Orbit · {items.length} Capabilities
            </p>
            <button
              type="button"
              onClick={() => {
                setOrbitPaused((p) => !p);
                setAutoAdvance((a) => !a);
              }}
              aria-label={orbitPaused ? "Resume skill orbit rotation" : "Pause skill orbit rotation"}
              className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-slate-50 px-2.5 py-1.5 text-xs font-semibold text-navy transition-colors hover:border-primary hover:text-primary whitespace-nowrap shrink-0"
            >
              {orbitPaused ? <Play className="size-3.5" /> : <Pause className="size-3.5" />}
              <span>{orbitPaused ? "Rotate" : "Pause"}</span>
            </button>
          </div>

          <div className="relative mx-auto my-4 flex h-[310px] w-[310px] items-center justify-center [--orbit-r:118px] sm:h-[364px] sm:w-[364px] sm:[--orbit-r:144px]">
            {/* Concentric Orbital Rings */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-4 rounded-full border border-dashed border-primary/25 sm:inset-5"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-12 rounded-full border border-border/80 sm:inset-14"
            />

            {/* Rotating Orbit Layer */}
            <div
              className="animate-orbit-spin absolute inset-0"
              style={{ animationPlayState: orbitPaused ? "paused" : "running" }}
            >
              {items.map((item, idx) => {
                const angle = (idx / items.length) * 360;
                const isSelected = idx === activeIndex;
                const NodeIcon = SKILL_ICON_MAP[item.iconKey];
                return (
                  <div
                    key={item.id}
                    className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
                    style={{
                      transform: `rotate(${angle}deg) translateY(calc(-1 * var(--orbit-r))) rotate(-${angle}deg)`,
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => handleSelectIndex(idx)}
                      aria-label={`Inspect ${item.name}`}
                      aria-pressed={isSelected}
                      style={{ animationPlayState: orbitPaused ? "paused" : "running" }}
                      className={`animate-orbit-counter inline-flex items-center gap-1 rounded-full border px-2.5 py-1.5 text-[11px] font-semibold transition-all duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:px-3 sm:text-xs ${
                        isSelected
                          ? "scale-110 border-navy bg-navy text-white shadow-md ring-4 ring-primary/20"
                          : "border-border bg-white text-navy shadow-xs hover:border-primary hover:text-primary"
                      }`}
                    >
                      <NodeIcon className="size-3 shrink-0 sm:size-3.5" />
                      <span>{item.shortLabel}</span>
                    </button>
                  </div>
                );
              })}
            </div>

            {/* Stationary Center Hub */}
            <div className="relative z-10 flex size-36 flex-col items-center justify-center rounded-full border border-border bg-white/95 p-3 text-center shadow-soft backdrop-blur-sm sm:size-44">
              <CircularGauge
                level={activeSkill.level}
                size={84}
                strokeWidth={6}
                inView={hubInView}
                active
              />
              <p className="mt-1.5 max-w-[115px] truncate font-display text-xs font-bold text-navy sm:max-w-[140px] sm:text-sm">
                {activeSkill.shortLabel}
              </p>
              <p className="font-mono text-[10px] font-medium text-amber-600">
                ★ {activeOutOfTen} / 10
              </p>
            </div>
          </div>

          <p className="text-center text-xs text-muted-foreground">
            Click or hover any orbiting skill to inspect capabilities
          </p>
        </div>

        {/* Right: Detailed Capability Brief Panel */}
        <div className="flex h-[540px] flex-col justify-between rounded-3xl border border-border bg-card p-6 shadow-soft sm:p-8 lg:h-[520px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSkill.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="flex min-h-0 flex-1 flex-col"
            >
              <div className="flex shrink-0 flex-wrap items-start justify-between gap-4 border-b border-border/80 pb-4">
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
                    <ActiveIcon className="size-4 shrink-0 text-primary" />
                    <span>{activeSkill.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">
                      {activeIndex + 1} / {items.length}
                    </span>
                  </div>
                  <h3 className="mt-1.5 font-display text-2xl font-bold text-navy sm:text-3xl">
                    {activeSkill.name}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-primary">
                    {activeSkill.subtitle}
                  </p>
                </div>

                <div className="flex shrink-0 flex-col items-end gap-1.5">
                  <span className="font-display text-2xl font-bold tabular-nums text-navy">
                    {activeOutOfTen}{" "}
                    <span className="text-sm font-medium text-muted-foreground">/ 10</span>
                  </span>
                  <StarRatingRow
                    name={activeSkill.name}
                    level={activeSkill.level}
                    inView
                    delayBase={0.02}
                  />
                </div>
              </div>

              <div className="mt-4 min-h-0 flex-1 space-y-5 overflow-y-auto pr-2">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Overview
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600 sm:text-[15px]">
                    {activeSkill.brief}
                  </p>
                </div>

                {(!activeSkill.expertiseGroups || activeSkill.expertiseGroups.length === 0) && (
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      What I Know &amp; Can Deliver
                    </p>
                    <ul className="mt-2 space-y-2">
                      {activeSkill.capabilities.map((cap) => (
                        <li
                          key={cap}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-navy/90"
                        >
                          <Check className="mt-1 size-4 shrink-0 text-primary" />
                          <span>{cap}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {activeSkill.expertiseGroups && activeSkill.expertiseGroups.length > 0 && (
                  <div className="border-t border-border/80 pt-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                        Skills &amp; Expertise Breakdown
                      </p>
                      <span className="font-mono text-[11px] font-medium text-primary">
                        {activeSkill.expertiseGroups.length} Topics · Scroll to view all
                      </span>
                    </div>

                    <div className="mt-3 divide-y divide-border/70">
                      {activeSkill.expertiseGroups.map((group, gIdx) => (
                        <div key={group.title} className="py-3 first:pt-1 last:pb-1">
                          <h4 className="flex items-baseline gap-2 text-sm font-bold text-navy">
                            <span className="font-mono text-xs font-semibold tabular-nums text-primary">
                              {String(gIdx + 1).padStart(2, "0")}.
                            </span>
                            <span>{group.title}</span>
                          </h4>
                          <p className="mt-1 pl-6 text-xs leading-relaxed text-slate-600 sm:text-[13px]">
                            {group.details}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="border-t border-border/70 pt-3 text-xs text-slate-600">
                  <span className="font-semibold text-navy">Key Focus: </span>
                  <span>{activeSkill.tools.join(" · ")}</span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="mt-4 flex shrink-0 flex-wrap items-center justify-between gap-3 border-t border-border/80 pt-4">
            <div className="flex items-center gap-1.5">
              {items.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelectIndex(idx)}
                  aria-label={`Select ${item.name}`}
                  className={`h-2 rounded-full transition-all ${
                    idx === activeIndex ? "w-6 bg-primary" : "w-2 bg-border hover:bg-primary/40"
                  }`}
                />
              ))}
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => stepSkill(-1)}
                aria-label="Previous skill"
                className="inline-flex items-center gap-1 rounded-lg border border-border bg-white px-3 py-1.5 text-xs font-semibold text-navy transition-colors hover:border-primary hover:text-primary whitespace-nowrap shrink-0"
              >
                <ChevronLeft className="size-4" />
                <span>Previous</span>
              </button>
              <button
                type="button"
                onClick={() => stepSkill(1)}
                aria-label="Next skill"
                className="inline-flex items-center gap-1 rounded-lg bg-navy px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-primary whitespace-nowrap shrink-0"
              >
                <span>Next Skill</span>
                <ChevronRight className="size-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* All 11 Separated Skills — Circular Radial Gauges + Star Ratings */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((skill, idx) => (
          <SkillRadialCard
            key={skill.id}
            skill={skill}
            index={idx}
            selected={idx === activeIndex}
            onSelect={() => handleSelectIndex(idx, true)}
          />
        ))}
      </div>
    </div>
  );
}
