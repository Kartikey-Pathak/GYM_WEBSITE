"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Zero-layout-shift text-writing reveal component.
 * Reserves final bounding dimensions via an invisible static copy so mobile/desktop
 * wrapping never shifts surrounding elements while typing.
 */
export default function ScrollTypeText({
  text,
  speed = 28,
  delay = 0,
  showCaret = true,
  retriggerKey,
  className = "",
}) {
  const hostRef = useRef(null);
  const inViewRef = useRef(false);
  const [started, setStarted] = useState(false);
  const [count, setCount] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      setStarted(true);
      setCount(text.length);
      setDone(true);
      return;
    }

    if (inViewRef.current && retriggerKey !== undefined) {
      setCount(0);
      setDone(false);
      setStarted(true);
      return;
    }

    const el = hostRef.current;
    if (!el) return;

    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          inViewRef.current = true;
          setStarted(true);
          obs.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    obs.observe(el);
    return () => obs.disconnect();
  }, [text, retriggerKey]);

  useEffect(() => {
    if (!started || done) return;

    if (count >= text.length) {
      const finishTimer = setTimeout(() => setDone(true), 450);
      return () => clearTimeout(finishTimer);
    }

    const wait = count === 0 && delay > 0 ? delay : speed;
    const timer = setTimeout(() => {
      setCount((c) => Math.min(c + 1, text.length));
    }, wait);

    return () => clearTimeout(timer);
  }, [started, count, done, text, speed, delay]);

  return (
    <span ref={hostRef} aria-label={text} className={`relative inline-block ${className}`}>
      {/* Invisible layout reservation */}
      <span aria-hidden="true" className="opacity-0 select-none pointer-events-none">
        {text}
      </span>

      {/* Live typed overlay */}
      <span aria-hidden="true" className="absolute inset-0">
        {text.slice(0, count)}
        {showCaret && started && !done && (
          <span className="ml-1 inline-block h-[0.82em] w-[2.5px] align-baseline bg-crimson-bright rounded-full" />
        )}
      </span>
    </span>
  );
}
