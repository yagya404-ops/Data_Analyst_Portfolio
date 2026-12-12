import { AnimatePresence, motion } from "motion/react";
import { RotateCcw, Upload } from "lucide-react";
import { useEffect, useRef, useState, type ChangeEvent } from "react";

const PHOTO_STORAGE_KEY = "vishal_portfolio_portrait_v2";

const PORTRAITS = [
  {
    src: "/assets/aistudio/Microsoft_Corporate_Desk_Portrait_d3bd68c0.png",
    alt: "Vishal Kumar — Data Analyst & AI Trainer (Microsoft)",
    mode: "desk" as const,
    objectPos: "object-[81.5%_top]",
    hideLeftText: false,
  },
  {
    src: "/assets/aistudio/power_bi_transparent_background_d514e4e3.png",
    alt: "Vishal Kumar — Power BI & Data Analytics Trainer",
    mode: "desk" as const,
    objectPos: "object-[87%_top]",
    hideLeftText: true,
  },
  {
    src: "/assets/aistudio/Microsoft_Power_BI_Certificate_Presentation_2e62a3e2.png",
    alt: "Vishal Kumar — Microsoft Power BI Certificate",
    mode: "certificate" as const,
    objectPos: "object-center",
    hideLeftText: false,
  },
] as const;

export function PortraitShowcase({
  onPortraitChange,
}: {
  onPortraitChange?: () => void;
} = {}) {
  const [customPhoto, setCustomPhoto] = useState<string | null>(() => {
    try {
      return window.localStorage.getItem(PHOTO_STORAGE_KEY);
    } catch {
      return null;
    }
  });
  const [photoIndex, setPhotoIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const inputRef = useRef<HTMLInputElement>(null);
  const lastScrollYRef = useRef(0);
  const lastSwitchAtRef = useRef(0);
  const onChangeRef = useRef(onPortraitChange);
  onChangeRef.current = onPortraitChange;

  const advancePortrait = () => {
    setPhotoIndex((prev) => (prev + 1) % PORTRAITS.length);
    onChangeRef.current?.();
  };

  // Automatically cycle across all 3 portraits every 2 seconds (paused on hover)
  useEffect(() => {
    if (customPhoto || isHovered) return;
    const id = window.setInterval(() => {
      advancePortrait();
    }, 2000);
    return () => window.clearInterval(id);
  }, [customPhoto, isHovered, photoIndex]);

  // Also switch portrait smoothly when the user scrolls the page
  useEffect(() => {
    if (customPhoto) return;
    lastScrollYRef.current = window.scrollY;

    const handleScroll = () => {
      const currentY = window.scrollY;
      const now = Date.now();
      if (
        Math.abs(currentY - lastScrollYRef.current) >= 85 &&
        now - lastSwitchAtRef.current >= 900
      ) {
        lastScrollYRef.current = currentY;
        lastSwitchAtRef.current = now;
        advancePortrait();
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [customPhoto]);

  const handlePhotoUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setCustomPhoto(reader.result);
        try {
          window.localStorage.setItem(PHOTO_STORAGE_KEY, reader.result);
        } catch {
          // Ignore storage quota errors cleanly
        }
      }
    };
    reader.readAsDataURL(file);
  };

  const handleReset = () => {
    setCustomPhoto(null);
    try {
      window.localStorage.removeItem(PHOTO_STORAGE_KEY);
    } catch {
      // Ignore storage errors cleanly
    }
  };

  const currentPortrait = PORTRAITS[photoIndex];

  return (
    <div
      className="group relative h-full w-full cursor-pointer overflow-hidden bg-white"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => {
        if (!customPhoto) {
          advancePortrait();
        }
      }}
      role={!customPhoto ? "button" : undefined}
      tabIndex={!customPhoto ? 0 : undefined}
      onKeyDown={(e) => {
        if (!customPhoto && (e.key === "Enter" || e.key === " ")) {
          e.preventDefault();
          advancePortrait();
        }
      }}
      aria-label={!customPhoto ? "Switch Vishal Kumar portrait photo" : undefined}
    >
      {customPhoto ? (
        <img
          src={customPhoto}
          alt="Vishal Kumar — Data Analyst & AI Trainer"
          className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.06]"
        />
      ) : (
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={currentPortrait.src}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.02 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="relative h-full w-full overflow-hidden bg-white"
          >
            {currentPortrait.mode === "desk" ? (
              <>
                {/* Mouse Away (Default): Straightened passport-style centered portrait with zero background wording */}
                <img
                  src={currentPortrait.src}
                  alt={currentPortrait.alt}
                  className={`h-full w-full origin-[50%_0%] translate-y-[3%] scale-[1.52] rotate-[4deg] object-cover ${currentPortrait.objectPos} transition-all duration-500 ease-out group-hover:translate-y-0 group-hover:scale-100 group-hover:rotate-0 group-hover:opacity-0`}
                />
                {currentPortrait.hideLeftText && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute top-[26%] left-0 h-[32%] w-[13%] bg-white transition-opacity duration-300 group-hover:opacity-0"
                  />
                )}
                {/* Mouse Hover: Full photo showing chair, laptop, desk & logo */}
                <img
                  src={currentPortrait.src}
                  alt={currentPortrait.alt}
                  aria-hidden="true"
                  className="absolute inset-0 h-full w-full bg-white object-contain px-2 opacity-0 transition-all duration-500 ease-out group-hover:scale-[1.04] group-hover:opacity-100"
                />
              </>
            ) : (
              /* Certificate Portrait: Full view by default, face + certificate zoom on hover */
              <img
                src={currentPortrait.src}
                alt={currentPortrait.alt}
                className="h-full w-full origin-[45%_22%] bg-white object-contain pt-1 transition-transform duration-500 ease-out group-hover:scale-[1.22]"
              />
            )}
          </motion.div>
        </AnimatePresence>
      )}

      {/* Subtle hover bottom gradient for clean action legibility */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-navy/50 via-navy/15 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />

      {!customPhoto && (
        <div
          onClick={(e) => e.stopPropagation()}
          className="absolute bottom-4 left-1/2 z-20 flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-navy/15 px-2.5 py-1 backdrop-blur-sm"
        >
          {PORTRAITS.map((p, idx) => (
            <button
              key={p.src}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                if (idx !== photoIndex) {
                  setPhotoIndex(idx);
                  onChangeRef.current?.();
                }
              }}
              aria-label={`Show portrait ${idx + 1}`}
              className={`h-1.5 rounded-full transition-all ${
                idx === photoIndex ? "w-5 bg-navy" : "w-1.5 bg-navy/40 hover:bg-navy/70"
              }`}
            />
          ))}
        </div>
      )}

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        onChange={handlePhotoUpload}
        className="hidden"
        aria-label="Change portrait photo"
      />

      <div
        onClick={(e) => e.stopPropagation()}
        className="absolute right-4 bottom-4 z-20 flex items-center gap-2 opacity-0 transition-opacity duration-300 group-hover:opacity-100 focus-within:opacity-100"
      >
        {customPhoto && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handleReset();
            }}
            className="inline-flex items-center gap-1 rounded-full bg-white/95 px-3 py-1.5 text-xs font-medium text-navy shadow-sm backdrop-blur-md transition-colors hover:bg-white"
            title="Restore default portraits"
          >
            <RotateCcw className="size-3.5" />
            <span>Reset</span>
          </button>
        )}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            inputRef.current?.click();
          }}
          className="inline-flex items-center gap-1.5 rounded-full bg-navy/90 px-3.5 py-1.5 text-xs font-medium text-navy-foreground shadow-sm backdrop-blur-md transition-colors hover:bg-primary"
          title="Change portrait photo"
        >
          <Upload className="size-3.5" />
          <span>Change Photo</span>
        </button>
      </div>
    </div>
  );
}
