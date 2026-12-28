"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";

function DumbbellIcon({ className = "h-7 w-7", compact = false }) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {/* Knurled Steel Handle */}
      <rect
        x="11"
        y="16.2"
        width="14"
        height="3.6"
        rx="1.2"
        fill="#fafaf8"
        stroke="#0a0a0b"
        strokeWidth="0.8"
      />
      {/* Inner Crimson Plates */}
      <rect
        x="7.5"
        y="10.5"
        width="4"
        height="15"
        rx="1.5"
        fill="#dc2626"
        stroke="#0a0a0b"
        strokeWidth="1"
      />
      <rect
        x="24.5"
        y="10.5"
        width="4"
        height="15"
        rx="1.5"
        fill="#dc2626"
        stroke="#0a0a0b"
        strokeWidth="1"
      />
      {/* Outer Obsidian Bumper Plates with Chalk Rim */}
      <rect
        x="3.5"
        y="12.5"
        width="3.8"
        height="11"
        rx="1.4"
        fill={compact ? "#fafaf8" : "#0a0a0b"}
        stroke="#fafaf8"
        strokeWidth="1"
      />
      <rect
        x="28.7"
        y="12.5"
        width="3.8"
        height="11"
        rx="1.4"
        fill={compact ? "#fafaf8" : "#0a0a0b"}
        stroke="#fafaf8"
        strokeWidth="1"
      />
    </svg>
  );
}

export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [cursorLabel, setCursorLabel] = useState("");
  const [isPressed, setIsPressed] = useState(false);
  const [spinDeg, setSpinDeg] = useState(-28);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const springX = useSpring(mouseX, { stiffness: 520, damping: 34, mass: 0.35 });
  const springY = useSpring(mouseY, { stiffness: 520, damping: 34, mass: 0.35 });

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine) and (hover: hover)").matches;
    if (!finePointer) return;
    setEnabled(true);

    let lastLabel = "";

    const handleMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setVisible((v) => (v ? v : true));

      const target = e.target?.closest?.("[data-cursor]");
      const nextLabel = target ? target.getAttribute("data-cursor") || "" : "";
      if (nextLabel !== lastLabel) {
        lastLabel = nextLabel;
        setCursorLabel(nextLabel);
      }
    };

    const handleLeave = () => setVisible(false);
    const handleDown = () => {
      setIsPressed(true);
      setSpinDeg((deg) => deg + 180);
    };
    const handleUp = () => setIsPressed(false);

    window.addEventListener("mousemove", handleMove, { passive: true });
    document.addEventListener("mouseleave", handleLeave);
    window.addEventListener("mousedown", handleDown, { passive: true });
    window.addEventListener("mouseup", handleUp, { passive: true });

    return () => {
      window.removeEventListener("mousemove", handleMove);
      document.removeEventListener("mouseleave", handleLeave);
      window.removeEventListener("mousedown", handleDown);
      window.removeEventListener("mouseup", handleUp);
    };
  }, [mouseX, mouseY]);

  if (!enabled) return null;

  const hasLabel = cursorLabel.length > 0;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-[90] hidden md:flex items-center justify-center"
      style={{
        x: springX,
        y: springY,
        translateX: "-50%",
        translateY: "-50%",
      }}
      animate={{
        opacity: visible ? 1 : 0,
        scale: isPressed ? 0.82 : 1,
      }}
      transition={{ duration: 0.14 }}
    >
      {hasLabel ? (
        <motion.div
          initial={{ scale: 0.85, opacity: 0.8 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 420, damping: 28 }}
          className="flex items-center gap-1.5 rounded-full border border-crimson/80 bg-obsidian/92 px-3 py-1.5 shadow-[0_8px_24px_rgba(220,38,38,0.35)]"
        >
          <motion.span
            animate={{ rotate: spinDeg }}
            transition={{ type: "spring", stiffness: 280, damping: 16 }}
            className="inline-flex"
          >
            <DumbbellIcon className="h-4 w-4" compact />
          </motion.span>
          <span className="font-mono text-[10px] font-bold tracking-[0.16em] text-chalk uppercase whitespace-nowrap">
            {cursorLabel}
          </span>
        </motion.div>
      ) : (
        <motion.div
          animate={{ rotate: spinDeg }}
          transition={{ type: "spring", stiffness: 280, damping: 16 }}
          className="drop-shadow-[0_4px_10px_rgba(10,10,11,0.45)]"
        >
          <DumbbellIcon className="h-8 w-8" />
        </motion.div>
      )}
    </motion.div>
  );
}
