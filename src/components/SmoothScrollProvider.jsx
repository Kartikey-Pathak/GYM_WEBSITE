"use client";

import { createContext, useContext, useEffect, useRef, useState, useCallback } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MotionConfig } from "motion/react";

gsap.registerPlugin(ScrollTrigger);

const GymContext = createContext({
  scrollTo: () => {},
  openTrialModal: () => {},
  closeTrialModal: () => {},
  isTrialOpen: false,
  selectedProgram: "",
  activeSection: "hero",
  setActiveSection: () => {},
});

export function useGym() {
  return useContext(GymContext);
}

export default function SmoothScrollProvider({ children }) {
  const lenisRef = useRef(null);
  const [isTrialOpen, setIsTrialOpen] = useState(false);
  const [selectedProgram, setSelectedProgram] = useState("Strength & Hypertrophy");
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    // Prevent mobile URL-bar resize events from triggering costly ScrollTrigger.refresh()
    ScrollTrigger.config({ ignoreMobileResize: true });

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isTouchDevice =
      typeof window !== "undefined" &&
      window.matchMedia("(pointer: coarse)").matches;

    // Keep native 120Hz hardware scrolling on touch devices; run Lenis on desktop wheel
    if (prefersReduced || isTouchDevice) return;

    const lenis = new Lenis({
      lerp: 0.14,
      smoothWheel: true,
      wheelMultiplier: 1,
    });

    lenisRef.current = lenis;
    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Delegated touch tap trigger for .fluid-surface bottom-to-top liquid wave
  useEffect(() => {
    const timers = new WeakMap();

    const triggerFluid = (e) => {
      const target = e.target?.closest?.(".fluid-surface");
      if (!target) return;

      const prevTimer = timers.get(target);
      if (prevTimer) clearTimeout(prevTimer);

      target.setAttribute("data-fluid-active", "true");
      const timer = setTimeout(() => {
        target.removeAttribute("data-fluid-active");
      }, 440);
      timers.set(target, timer);
    };

    document.addEventListener("pointerdown", triggerFluid, { passive: true });
    return () => {
      document.removeEventListener("pointerdown", triggerFluid);
    };
  }, []);

  useEffect(() => {
    if (!lenisRef.current) return;
    if (isTrialOpen) {
      lenisRef.current.stop();
    } else {
      lenisRef.current.start();
    }
  }, [isTrialOpen]);

  const scrollTo = useCallback((target) => {
    if (!target) return;
    const el =
      typeof target === "string" ? document.querySelector(target) : target;
    if (!el) return;

    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { offset: -20, duration: 0.95 });
    } else {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  const openTrialModal = useCallback((program = "Strength & Hypertrophy") => {
    setSelectedProgram(program);
    setIsTrialOpen(true);
  }, []);

  const closeTrialModal = useCallback(() => {
    setIsTrialOpen(false);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <GymContext.Provider
        value={{
          scrollTo,
          openTrialModal,
          closeTrialModal,
          isTrialOpen,
          selectedProgram,
          activeSection,
          setActiveSection,
        }}
      >
        {children}
      </GymContext.Provider>
    </MotionConfig>
  );
}
