"use client";

import React, { useEffect, useRef, useState } from "react";

export default function FigmaCursor() {
  const cursorRef = useRef(null);
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [isPointer, setIsPointer] = useState(false);
  const [isPressed, setIsPressed] = useState(false);
  const [customLabel, setCustomLabel] = useState("");

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)");
    if (!finePointer.matches) return;

    setEnabled(true);
    document.documentElement.classList.add("figma-cursor-active");

    let rafId = 0;
    let targetX = -100;
    let targetY = -100;

    const updatePosition = () => {
      rafId = 0;
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${targetX}px, ${targetY}px, 0)`;
      }
    };

    const handleMouseMove = (e) => {
      targetX = e.clientX;
      targetY = e.clientY;
      setVisible(true);

      const labeledEl = e.target?.closest?.("[data-cursor-label]");
      const nextLabel = labeledEl?.getAttribute?.("data-cursor-label") || "";
      setCustomLabel((prev) => (prev === nextLabel ? prev : nextLabel));

      const interactive = e.target?.closest?.(
        'a, button, input, textarea, select, [role="button"], [tabindex]:not([tabindex="-1"]), .cursor-pointer'
      );
      setIsPointer(Boolean(interactive));

      if (!rafId) {
        rafId = requestAnimationFrame(updatePosition);
      }
    };

    const handleMouseDown = () => setIsPressed(true);
    const handleMouseUp = () => setIsPressed(false);
    const handleMouseLeave = () => setVisible(false);
    const handleMouseEnter = () => setVisible(true);

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("mousedown", handleMouseDown, { passive: true });
    window.addEventListener("mouseup", handleMouseUp, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);

    return () => {
      document.documentElement.classList.remove("figma-cursor-active");
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  if (!enabled) return null;

  const pillText = customLabel || (isPointer ? "Click" : "You");
  const isHighlighted = Boolean(customLabel) || isPointer;

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className={`fixed top-0 left-0 z-[10000] pointer-events-none select-none transition-opacity duration-150 ${
        visible ? "opacity-100" : "opacity-0"
      }`}
      style={{ willChange: "transform" }}
    >
      <div
        className={`relative transition-transform duration-150 ease-out origin-top-left ${
          isPressed ? "scale-90" : isHighlighted ? "scale-105" : "scale-100"
        }`}
      >
        {/* Classic Figma Multiplayer Cursor SVG */}
        <svg
          width="22"
          height="24"
          viewBox="0 0 22 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="drop-shadow-[0_3px_8px_rgba(13,153,255,0.45)]"
        >
          <path
            d="M2.2 1.8L20.2 11.2L11.7 13.6L8.2 21.8L2.2 1.8Z"
            fill={isHighlighted ? "#A259FF" : "#0D99FF"}
            stroke="#FFFFFF"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
        </svg>

        {/* Figma Multiplayer Name / Context Pill */}
        <div
          dir="auto"
          className={`absolute left-4 top-4 max-w-[170px] truncate px-2 py-0.5 rounded-full text-[10px] font-mono font-semibold text-white whitespace-nowrap shadow-md border border-white/25 transition-colors duration-150 ${
            isHighlighted ? "bg-[#A259FF]" : "bg-[#0D99FF]"
          }`}
        >
          {pillText}
        </div>
      </div>
    </div>
  );
}
