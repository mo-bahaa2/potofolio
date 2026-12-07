"use client";

import React, { useEffect, useState } from "react";

export default function MobileTouchPing() {
  const [pings, setPings] = useState([]);

  useEffect(() => {
    const isTouchDevice =
      window.matchMedia("(pointer: coarse)").matches ||
      "ontouchstart" in window;
    if (!isTouchDevice) return;

    const handlePointerDown = (e) => {
      if (e.pointerType && e.pointerType !== "touch") return;

      const id = `${Date.now()}-${Math.random()}`;
      const x = e.clientX;
      const y = e.clientY;

      setPings((prev) => [...prev.slice(-3), { id, x, y }]);

      // Subtle haptic feedback when tapping interactive elements
      const interactive = e.target?.closest?.(
        'a, button, [role="button"], input, select, textarea'
      );
      if (interactive && typeof navigator !== "undefined" && navigator.vibrate) {
        try {
          navigator.vibrate(8);
        } catch {}
      }

      window.setTimeout(() => {
        setPings((prev) => prev.filter((p) => p.id !== id));
      }, 420);
    };

    window.addEventListener("pointerdown", handlePointerDown, {
      passive: true,
    });
    return () => {
      window.removeEventListener("pointerdown", handlePointerDown);
    };
  }, []);

  if (pings.length === 0) return null;

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-[9998] pointer-events-none overflow-hidden"
    >
      {pings.map((ping) => (
        <span
          key={ping.id}
          style={{ left: ping.x, top: ping.y }}
          className="figma-touch-ping"
        >
          <span className="figma-touch-ping-core" />
        </span>
      ))}
    </div>
  );
}
