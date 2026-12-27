"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";

export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [cursorLabel, setCursorLabel] = useState("");
  const [isPressed, setIsPressed] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const springX = useSpring(mouseX, { stiffness: 450, damping: 32, mass: 0.4 });
  const springY = useSpring(mouseY, { stiffness: 450, damping: 32, mass: 0.4 });

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    if (!finePointer) return;
    setEnabled(true);

    const handleMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setVisible(true);

      const target = e.target?.closest?.("[data-cursor]");
      if (target) {
        setCursorLabel(target.getAttribute("data-cursor") || "");
      } else {
        setCursorLabel("");
      }
    };

    const handleLeave = () => setVisible(false);
    const handleDown = () => setIsPressed(true);
    const handleUp = () => setIsPressed(false);

    window.addEventListener("mousemove", handleMove, { passive: true });
    document.addEventListener("mouseleave", handleLeave);
    window.addEventListener("mousedown", handleDown);
    window.addEventListener("mouseup", handleUp);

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
        scale: isPressed ? 0.84 : 1,
      }}
      transition={{ duration: 0.16 }}
    >
      <motion.div
        animate={{
          width: hasLabel ? "auto" : 18,
          height: hasLabel ? 34 : 18,
          paddingLeft: hasLabel ? 14 : 0,
          paddingRight: hasLabel ? 14 : 0,
          backgroundColor: hasLabel ? "#dc2626" : "rgba(250, 250, 248, 0.14)",
          borderColor: hasLabel ? "#dc2626" : "rgba(250, 250, 248, 0.5)",
        }}
        transition={{ type: "spring", stiffness: 380, damping: 28 }}
        className="flex items-center justify-center rounded-full border backdrop-blur-md shadow-lg"
      >
        {hasLabel ? (
          <span className="font-mono text-[10px] font-semibold tracking-[0.18em] text-chalk uppercase whitespace-nowrap">
            {cursorLabel}
          </span>
        ) : null}
      </motion.div>
    </motion.div>
  );
}
