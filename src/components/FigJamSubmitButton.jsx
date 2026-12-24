"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { LuCheck, LuSend } from "react-icons/lu";
import { cn } from "../app/lib/utils";

const DoubleChevron = ({ index, dotColor }) => {
  const base = index * 0.12;
  const dots = [
    { cx: 2, cy: 2, d: 0 },
    { cx: 5, cy: 5, d: 0.05 },
    { cx: 8, cy: 8, d: 0.1 },
    { cx: 5, cy: 11, d: 0.15 },
    { cx: 2, cy: 14, d: 0.2 },
    { cx: 6, cy: 2, d: 0.05 },
    { cx: 9, cy: 5, d: 0.1 },
    { cx: 12, cy: 8, d: 0.15 },
    { cx: 9, cy: 11, d: 0.2 },
    { cx: 6, cy: 14, d: 0.25 },
  ];

  return (
    <svg
      width="14"
      height="16"
      viewBox="0 0 14 16"
      aria-hidden="true"
      focusable="false"
      className="shrink-0 overflow-visible"
    >
      <g fill={dotColor}>
        {dots.map((p, i) => (
          <circle
            key={i}
            cx={p.cx}
            cy={p.cy}
            r="1.05"
            className="fj-dot"
            style={{ animationDelay: `${base + p.d}s` }}
          />
        ))}
      </g>
    </svg>
  );
};

export default function FigJamSubmitButton({
  label = "ابعت الاقتراح",
  sendingLabel = "جاري الإرسال",
  sentLabel = "تم الإرسال بنجاح!",
  submitting = false,
  submitted = false,
  isAr = true,
  className,
  accentFrom = "#0D99FF",
  accentTo = "#0284C7",
  dotColor = "#ffffff",
  ...props
}) {
  return (
    <button
      type="submit"
      disabled={submitting}
      dir="ltr"
      className={cn(
        "group/btn relative inline-flex h-12 w-full overflow-hidden rounded-xl transition-transform active:scale-[0.985] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D99FF] cursor-pointer disabled:cursor-wait",
        "bg-[linear-gradient(180deg,#0f172a_0%,#020618_100%)] shadow-[inset_0_1px_0_rgba(255,255,255,0.1),0_6px_16px_rgba(15,23,42,0.18)]",
        "dark:bg-[linear-gradient(180deg,#162044_0%,#0a1026_100%)] dark:border dark:border-cyan-500/25 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_6px_20px_rgba(6,182,212,0.2)]",
        className
      )}
      {...props}
    >
      <style>{`
        @keyframes fj-dot-wave {
          0%, 70%, 100% { opacity: 0.28; transform: scale(0.85); }
          35% { opacity: 1; transform: scale(1.05); }
        }
        @keyframes fj-mesh-drift {
          0% { background-position: 0px 0px; }
          100% { background-position: 16px 16px; }
        }
        .fj-dot {
          transform-box: fill-box;
          transform-origin: center;
          animation: fj-dot-wave 1.4s ease-in-out infinite;
        }
        .fj-mesh-active {
          animation: fj-mesh-drift 1.2s linear infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .fj-dot, .fj-mesh-active { animation: none; opacity: 1; }
        }
      `}</style>

      {/* Idle Label (visible before hover expansion) */}
      {!submitting && !submitted && (
        <span
          dir="auto"
          className="absolute inset-0 ps-12 pe-4 flex items-center justify-center text-sm font-semibold tracking-tight text-white transition-opacity duration-200 group-hover/btn:opacity-20"
        >
          {label}
        </span>
      )}

      {/* Expanding Dotted Chevron Bar (AntiMetal Hover + FigJam Mesh Sending State) */}
      <span
        aria-hidden={!submitting && !submitted}
        className={cn(
          "absolute bottom-1 left-1 top-1 z-10 flex items-center overflow-hidden rounded-lg transition-[width,background] duration-300 ease-[cubic-bezier(0.65,0,0.35,1)]",
          submitting || submitted
            ? "w-[calc(100%-0.5rem)] justify-center px-4"
            : "w-10 justify-start gap-3 pl-3 pr-2.5 group-hover/btn:w-[calc(100%-0.5rem)] group-hover/btn:justify-center group-hover/btn:gap-4"
        )}
        style={{
          background: submitted
            ? "linear-gradient(180deg, #10b981 0%, #059669 100%)"
            : `linear-gradient(180deg, ${accentFrom} 0%, ${accentTo} 100%)`,
          boxShadow:
            "inset 0 1px 0 rgba(255,255,255,0.4), inset 0 -2px 4px rgba(0,0,0,0.14), 0 2px 6px rgba(0,0,0,0.12)",
        }}
      >
        {/* FigJam Dotted Grid Mesh Overlay during Sending */}
        {submitting && (
          <>
            <span
              className="fj-mesh-active absolute inset-0 pointer-events-none opacity-80"
              style={{
                backgroundImage:
                  "radial-gradient(rgba(255,255,255,0.55) 1.15px, transparent 1.15px)",
                backgroundSize: "10px 10px",
              }}
            />
            {/* Figma Selection Corner Handles */}
            <span className="absolute top-1 left-1 w-1.5 h-1.5 bg-white rounded-[1px]" />
            <span className="absolute top-1 right-1 w-1.5 h-1.5 bg-white rounded-[1px]" />
            <span className="absolute bottom-1 left-1 w-1.5 h-1.5 bg-white rounded-[1px]" />
            <span className="absolute bottom-1 right-1 w-1.5 h-1.5 bg-white rounded-[1px]" />
          </>
        )}

        <AnimatePresence mode="wait" initial={false}>
          {submitting ? (
            <motion.span
              key="sending"
              dir="auto"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18 }}
              className="relative z-10 inline-flex items-center gap-2.5 text-sm font-bold text-white"
            >
              <motion.span
                animate={{
                  x: isAr ? [0, -5, 0] : [0, 5, 0],
                  y: [0, -4, 0],
                }}
                transition={{
                  repeat: Infinity,
                  duration: 0.85,
                  ease: "easeInOut",
                }}
                className="inline-flex"
              >
                <LuSend className="w-4 h-4" />
              </motion.span>
              <span>{sendingLabel}</span>
              <span className="inline-flex items-center gap-1">
                {[0, 1, 2].map((dot) => (
                  <motion.span
                    key={dot}
                    animate={{ opacity: [0.35, 1, 0.35], y: [0, -3, 0] }}
                    transition={{
                      repeat: Infinity,
                      duration: 0.75,
                      delay: dot * 0.15,
                    }}
                    className="w-1.5 h-1.5 rounded-full bg-white"
                  />
                ))}
              </span>
            </motion.span>
          ) : submitted ? (
            <motion.span
              key="sent"
              dir="auto"
              initial={{ opacity: 0, scale: 0.88 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.88 }}
              transition={{ type: "spring", stiffness: 360, damping: 22 }}
              className="relative z-10 inline-flex items-center gap-2 text-sm font-bold text-white"
            >
              <LuCheck className="w-4 h-4" />
              <span>{sentLabel}</span>
            </motion.span>
          ) : (
            <span className="inline-flex items-center gap-3 group-hover/btn:gap-4 transition-all">
              <DoubleChevron index={0} dotColor={dotColor} />
              <DoubleChevron index={1} dotColor={dotColor} />
              <DoubleChevron index={2} dotColor={dotColor} />
              <DoubleChevron index={3} dotColor={dotColor} />
              <DoubleChevron index={4} dotColor={dotColor} />
              <DoubleChevron index={5} dotColor={dotColor} />
            </span>
          )}
        </AnimatePresence>
      </span>
    </button>
  );
}
