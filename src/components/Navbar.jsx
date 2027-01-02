"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, AnimatePresence } from "motion/react";
import { Flame, Dumbbell, Compass, Sparkles, PhoneCall, ArrowUpRight } from "lucide-react";
import { useGym } from "./SmoothScrollProvider";
import { GYM_INFO } from "@/data/gymData";

gsap.registerPlugin(ScrollTrigger);

const NAV_LINKS = [
  { id: "philosophy", num: "01", label: "About", href: "#philosophy" },
  { id: "zones", num: "02", label: "Zones", href: "#zones" },
  { id: "programs", num: "03", label: "Programs", href: "#programs" },
  { id: "split-lab", num: "04", label: "Split Lab", href: "#split-lab" },
  { id: "faq", num: "05", label: "FAQ", href: "#faq" },
];

const MOBILE_DOCK = [
  { id: "zones", label: "Zones", href: "#zones", icon: Compass },
  { id: "programs", label: "Tracks", href: "#programs", icon: Dumbbell },
  { id: "split-lab", label: "Split", href: "#split-lab", icon: Sparkles },
];

export default function Navbar() {
  const { scrollTo, openTrialModal, activeSection, setActiveSection } = useGym();
  const headerRef = useRef(null);
  const barRef = useRef(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      if (!barRef.current) return;

      mm.add("(min-width: 768px)", () => {
        gsap.fromTo(
          barRef.current,
          {
            scale: 1,
            y: 0,
            borderRadius: "0px",
            backgroundColor: "rgba(10, 10, 11, 0.72)",
          },
          {
            scale: 0.9,
            y: 12,
            borderRadius: "32px",
            backgroundColor: "rgba(10, 10, 11, 0.92)",
            transformOrigin: "50% 0%",
            ease: "none",
            scrollTrigger: {
              start: 0,
              end: 360,
              scrub: true,
            },
          }
        );
      });

      mm.add("(max-width: 767px)", () => {
        gsap.fromTo(
          barRef.current,
          {
            scale: 1,
            y: 0,
            borderRadius: "0px",
            backgroundColor: "rgba(10, 10, 11, 0.78)",
          },
          {
            scale: 0.94,
            y: 8,
            borderRadius: "30px",
            backgroundColor: "rgba(10, 10, 11, 0.94)",
            transformOrigin: "50% 0%",
            ease: "none",
            scrollTrigger: {
              start: 0,
              end: 280,
              scrub: true,
            },
          }
        );
      });
    });

    return () => {
      mm.revert();
      ctx.revert();
    };
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const handleOutside = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target)) {
        setMobileMenuOpen(false);
      }
    };

    const handleKey = (e) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };

    document.addEventListener("pointerdown", handleOutside);
    window.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("pointerdown", handleOutside);
      window.removeEventListener("keydown", handleKey);
    };
  }, [mobileMenuOpen]);

  useEffect(() => {
    const sectionIds = ["hero", "philosophy", "zones", "programs", "split-lab", "reviews", "faq"];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: 0.01 }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [setActiveSection]);

  const handleNav = (href, id) => {
    setMobileMenuOpen(false);
    if (id) setActiveSection(id);
    scrollTo(href);
  };

  return (
    <>
      {/* Mobile Click-Anywhere Backdrop */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="true"
            className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          />
        )}
      </AnimatePresence>

      {/* Unique Architectural Command Header */}
      <header ref={headerRef} className="fixed top-0 left-0 right-0 z-50">
        <div
          ref={barRef}
          className="w-full overflow-hidden will-change-transform ring-1 ring-white/15 shadow-[0_12px_30px_rgba(0,0,0,0.28)]"
        >
          <div className="mx-auto flex w-full max-w-[1536px] items-center justify-between gap-2 px-4 sm:px-5 lg:px-4 py-2 lg:py-2.5">
          {/* Left: Architectural Brand Lockup */}
          <button
            type="button"
            onClick={() => handleNav("#hero", "hero")}
            className="group flex items-center gap-2.5 text-left min-w-0 shrink-0"
          >
            <div className="relative h-9 w-9 sm:h-10 sm:w-10 overflow-hidden rounded-full border border-crimson/70 bg-black shrink-0 shadow-[0_0_16px_rgba(220,38,38,0.28)]">
              <Image
                src="/logo.jpeg"
                alt="Powerhouse Gym Logo"
                fill
                loading="eager"
                quality={82}
                sizes="40px"
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
            </div>

            <div className="leading-none">
              <div className="flex items-baseline gap-1.5">
                <span className="font-display text-xl sm:text-2xl font-extrabold tracking-[0.06em] text-chalk uppercase">
                  POWERHOUSE
                </span>
                <span className="font-display text-xl sm:text-2xl font-extrabold tracking-[0.06em] text-crimson uppercase">
                  GYM
                </span>
              </div>
              <div className="mt-0.5">
                <span className="font-mono text-[8.5px] sm:text-[9px] tracking-[0.18em] text-zinc-400 uppercase block">
                  Chitaipur • Varanasi
                </span>
              </div>
            </div>
          </button>

          {/* Center: Beveled Architectural Index Rail (Desktop) */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center rounded-full border border-white/12 bg-black/35 p-0.5"
          >
            {NAV_LINKS.map((item, idx) => {
              const active = activeSection === item.id;
              return (
                <div key={item.id} className="flex items-center">
                  {idx > 0 && <span className="h-3.5 w-px bg-white/10 mx-0.5" />}
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handleNav(item.href, item.id)}
                    className={`fluid-surface fluid-crimson relative flex items-baseline gap-1.5 rounded-full px-3 py-1.5 transition-colors ${
                      active ? "text-chalk" : "text-zinc-200 hover:text-chalk"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="desktop-nav-active-bg"
                        transition={{ type: "spring", stiffness: 420, damping: 32 }}
                        className="absolute inset-0 z-[1] rounded-full bg-white/12 border border-white/16"
                      />
                    )}
                    <span className="font-mono text-[9px] tracking-widest text-crimson-bright font-semibold">
                      {item.num}
                    </span>
                    <span className="font-display text-[15px] font-bold uppercase tracking-[0.11em]">
                      {item.label}
                    </span>
                  </motion.button>
                </div>
              );
            })}
          </nav>

          {/* Right: Direct Call + Fluid CTA + Mobile Menu Toggle */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            <motion.a
              href={`tel:${GYM_INFO.phones[0].replace(/\s+/g, "")}`}
              whileTap={{ scale: 0.95 }}
              className="fluid-surface fluid-crimson hidden xl:inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.06] px-4 py-2 font-display text-sm font-bold uppercase tracking-[0.1em] text-zinc-200 hover:border-crimson hover:text-chalk transition-colors"
            >
              <PhoneCall className="h-3.5 w-3.5 text-crimson-bright" />
              <span>79059 09427</span>
            </motion.a>

            <motion.button
              type="button"
              whileTap={{ scale: 0.94 }}
              onClick={() => {
                setMobileMenuOpen(false);
                openTrialModal("Free Day Pass & Floor Tour");
              }}
              data-cursor="BOOK"
              className="fluid-surface fluid-chalk inline-flex items-center gap-2 rounded-full bg-crimson px-4 sm:px-5 py-2 sm:py-2.5 font-display text-sm sm:text-base font-extrabold uppercase tracking-[0.1em] text-chalk shadow-[0_6px_22px_rgba(220,38,38,0.4)] transition-colors"
            >
              <span>Join Us</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </motion.button>

            <motion.button
              type="button"
              whileTap={{ scale: 0.9 }}
              aria-label="Toggle Menu"
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="fluid-surface fluid-crimson lg:hidden inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/18 bg-white/10 text-chalk"
            >
              <span className="relative flex h-3.5 w-4 flex-col justify-between">
                <span
                  className={`h-[2px] w-full rounded-full bg-current transition-transform duration-300 ${
                    mobileMenuOpen ? "translate-y-[6px] rotate-45" : ""
                  }`}
                />
                <span
                  className={`h-[2px] w-3/4 self-end rounded-full bg-crimson-bright transition-opacity duration-200 ${
                    mobileMenuOpen ? "opacity-0" : "opacity-100"
                  }`}
                />
                <span
                  className={`h-[2px] w-full rounded-full bg-current transition-transform duration-300 ${
                    mobileMenuOpen ? "-translate-y-[6px] -rotate-45" : ""
                  }`}
                />
              </span>
            </motion.button>
          </div>
          </div>
        </div>

        {/* Mobile Fullscreen Architectural Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ type: "spring", stiffness: 360, damping: 30 }}
              className="lg:hidden mx-3 mt-4 rounded-3xl border border-white/16 bg-obsidian/96 p-4 shadow-2xl"
            >
              <div className="flex flex-col gap-1.5">
                {NAV_LINKS.map((item, idx) => {
                  const active = activeSection === item.id;
                  return (
                    <motion.button
                      key={item.id}
                      type="button"
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.04 }}
                      whileTap={{ scale: 0.97 }}
                      onClick={() => handleNav(item.href, item.id)}
                      className={`fluid-surface fluid-crimson flex items-center justify-between rounded-xl border px-4 py-3 text-left transition-colors ${
                        active
                          ? "border-crimson/60 bg-crimson/15"
                          : "border-white/8 bg-white/[0.03]"
                      }`}
                    >
                      <span className="flex items-baseline gap-3">
                        <span className="font-mono text-[10px] tracking-widest text-crimson-bright">
                          {item.num}
                        </span>
                        <span className="font-display text-2xl font-extrabold uppercase tracking-[0.08em] text-chalk">
                          {item.label}
                        </span>
                      </span>
                      <ArrowUpRight className="h-4 w-4 text-zinc-400" />
                    </motion.button>
                  );
                })}
              </div>

              <div className="mt-3.5 space-y-2 pt-3 border-t border-white/10">
                <div className="grid grid-cols-2 gap-2">
                  {GYM_INFO.phones.map((ph) => (
                    <a
                      key={ph}
                      href={`tel:${ph.replace(/\s+/g, "")}`}
                      className="fluid-surface fluid-crimson flex items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/5 py-2.5 px-2 font-mono text-[10.5px] font-semibold tracking-wider text-chalk"
                    >
                      <PhoneCall className="h-3 w-3 text-crimson-bright shrink-0" />
                      <span>{ph.replace("+91 ", "")}</span>
                    </a>
                  ))}
                </div>
                <a
                  href={GYM_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="fluid-surface fluid-crimson flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 py-3 font-display text-sm font-bold uppercase tracking-wider text-chalk"
                >
                  <Compass className="h-3.5 w-3.5 text-crimson-bright" />
                  <span>Directions</span>
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Mobile Ergonomic Bottom Capsule Dock */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] pointer-events-none">
        <div className="pointer-events-auto mx-auto flex max-w-md items-center justify-between gap-1 rounded-full border border-white/18 bg-obsidian/94 p-1.5 shadow-[0_12px_30px_rgba(0,0,0,0.45)]">
          {MOBILE_DOCK.map((item) => {
            const Icon = item.icon;
            const active = activeSection === item.id;
            return (
              <motion.button
                key={item.id}
                type="button"
                whileTap={{ scale: 0.92 }}
                onClick={() => handleNav(item.href, item.id)}
                className={`fluid-surface fluid-crimson relative flex flex-1 flex-col items-center justify-center gap-0.5 rounded-full py-2 transition-colors ${
                  active ? "text-chalk" : "text-zinc-300"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="mobile-dock-active"
                    transition={{ type: "spring", stiffness: 450, damping: 32 }}
                    className="absolute inset-0 z-[1] rounded-full bg-white/14 border border-white/18"
                  />
                )}
                <Icon className={`relative z-10 h-4 w-4 ${active ? "text-crimson-bright" : ""}`} />
                <span className="relative z-10 font-display text-[11px] font-bold uppercase tracking-[0.12em]">
                  {item.label}
                </span>
              </motion.button>
            );
          })}

          <motion.button
            type="button"
            whileTap={{ scale: 0.92 }}
            onClick={() => openTrialModal("Free Trial Session")}
            className="fluid-surface fluid-chalk flex items-center gap-1.5 rounded-full bg-crimson px-4 py-2.5 font-display text-sm font-extrabold uppercase tracking-[0.1em] text-chalk shadow-[0_4px_16px_rgba(220,38,38,0.45)]"
          >
            <Flame className="h-3.5 w-3.5" />
            <span>Trial</span>
          </motion.button>
        </div>
      </div>
    </>
  );
}
