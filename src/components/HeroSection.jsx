"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "motion/react";
import { Star, MapPin, Clock, ArrowUpRight, Play, Film, PhoneCall } from "lucide-react";
import { useGym } from "./SmoothScrollProvider";
import { DARK_BLUR_DATA_URL, GYM_INFO } from "@/data/gymData";

gsap.registerPlugin(ScrollTrigger);

const HERO_REEL_SRC = encodeURI("/WhatsApp Video 2026-12-27 at 7.54.19 PM.mp4");

const ACCENT_PHRASES = [
  "At Chitaipur.",
  "In Varanasi.",
  "Every Single Day.",
  "With Pure Iron.",
  "Zero Shortcuts.",
];

export default function HeroSection() {
  const { openTrialModal, scrollTo } = useGym();
  const sectionRef = useRef(null);
  const triggerRef = useRef(null);
  const cardRef = useRef(null);
  const bgRef = useRef(null);
  const [heroMode, setHeroMode] = useState("cinema"); // "cinema" | "reel"
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [typedChars, setTypedChars] = useState(ACCENT_PHRASES[0].length);
  const [phase, setPhase] = useState("hold"); // "typing" | "hold" | "deleting"

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const target = ACCENT_PHRASES[phraseIdx];
    let timeoutId;

    if (phase === "hold") {
      timeoutId = setTimeout(() => setPhase("deleting"), 2100);
    } else if (phase === "deleting") {
      if (typedChars > 0) {
        timeoutId = setTimeout(() => setTypedChars((c) => c - 1), 28);
      } else {
        setPhraseIdx((i) => (i + 1) % ACCENT_PHRASES.length);
        setPhase("typing");
      }
    } else if (phase === "typing") {
      if (typedChars < target.length) {
        const nextChar = target[typedChars];
        const delay = nextChar === " " || nextChar === "." ? 72 : 48;
        timeoutId = setTimeout(() => setTypedChars((c) => c + 1), delay);
      } else {
        setPhase("hold");
      }
    }

    return () => clearTimeout(timeoutId);
  }, [phraseIdx, typedChars, phase]);

  const visibleAccent = ACCENT_PHRASES[phraseIdx].slice(0, typedChars);

  useEffect(() => {
    const mm = gsap.matchMedia();

    const ctx = gsap.context(() => {
      gsap.from(".hero-stagger", {
        y: 30,
        opacity: 0,
        duration: 0.85,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform",
      });

      if (cardRef.current && triggerRef.current) {
        // Desktop: 100vw x 100svh full-bleed -> shrinks smoothly 1:1 with Lenis scroll
        mm.add("(min-width: 768px)", () => {
          gsap.fromTo(
            cardRef.current,
            {
              scale: 1,
              borderRadius: "0px",
            },
            {
              scale: 0.9,
              borderRadius: "48px",
              transformOrigin: "50% 92%",
              ease: "none",
              scrollTrigger: {
                trigger: triggerRef.current,
                start: "top top",
                end: "bottom 42%",
                scrub: true,
              },
            }
          );
        });

        // Mobile: single-layer GPU transform shrink
        mm.add("(max-width: 767px)", () => {
          gsap.fromTo(
            cardRef.current,
            {
              scale: 1,
              borderRadius: "0px",
            },
            {
              scale: 0.94,
              borderRadius: "34px",
              transformOrigin: "50% 92%",
              ease: "none",
              scrollTrigger: {
                trigger: triggerRef.current,
                start: "top top",
                end: "bottom 45%",
                scrub: true,
              },
            }
          );
        });
      }
    }, sectionRef);

    return () => {
      mm.revert();
      ctx.revert();
    };
  }, []);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="bg-bone-grid relative pb-6 sm:pb-8 overflow-x-clip"
    >
      {/* Full-Screen Scroll-Shrink Wrapper */}
      <div ref={triggerRef} className="w-full">
        <div
          ref={cardRef}
          className="relative min-h-[100svh] w-full overflow-hidden bg-obsidian text-chalk flex flex-col justify-between will-change-transform"
        >
          {/* Media Layer */}
          <div ref={bgRef} className="absolute inset-0">
            {heroMode === "cinema" ? (
              <Image
                src="/hero-athlete.jpg"
                alt="Powerhouse Gym Varanasi athlete training with battle ropes"
                fill
                preload
                fetchPriority="high"
                quality={88}
                placeholder="blur"
                blurDataURL={DARK_BLUR_DATA_URL}
                sizes="100vw"
                className="object-cover object-center opacity-90"
              />
            ) : (
              <video
                key="hero-reel"
                src={HERO_REEL_SRC}
                autoPlay
                loop
                muted
                playsInline
                className="h-full w-full object-cover object-center opacity-85"
              />
            )}
            {/* Clean atmospheric vignette */}
            <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/35 to-obsidian/65" />
            <div className="absolute inset-0 bg-gradient-to-r from-obsidian/80 via-obsidian/20 to-transparent" />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -bottom-24 h-96 w-96 rounded-full"
              style={{
                background:
                  "radial-gradient(circle, rgba(220,38,38,0.22) 0%, rgba(220,38,38,0) 70%)",
              }}
            />
          </div>

          {/* Top Bar (padded cleanly below full-width initial Navbar) */}
          <div className="relative z-10 mx-auto w-full max-w-7xl flex flex-wrap items-center justify-between gap-2.5 px-4 sm:px-8 pt-20 sm:pt-24">
            <div className="hero-stagger inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/70 px-3 sm:px-3.5 py-1.5">
              <span className="flex items-center gap-1 text-amber-400">
                <Star className="h-3.5 w-3.5 fill-amber-400" />
                <span className="font-mono text-xs font-bold text-chalk">4.6</span>
              </span>
              <span className="h-3 w-px bg-white/20" />
              <span className="font-mono text-[9.5px] sm:text-[10px] uppercase tracking-[0.14em] text-zinc-300">
                101 Google Reviews • Varanasi
              </span>
            </div>

            {/* Interactive Media Toggle */}
            <div className="hero-stagger inline-flex items-center rounded-full border border-white/15 bg-black/70 p-1">
              <motion.button
                type="button"
                whileTap={{ scale: 0.94 }}
                onClick={() => setHeroMode("cinema")}
                className={`fluid-surface fluid-chalk inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[10px] uppercase tracking-wider transition-colors ${
                  heroMode === "cinema"
                    ? "bg-chalk text-obsidian font-semibold"
                    : "text-zinc-300 hover:text-obsidian"
                }`}
              >
                <Film className="h-3 w-3" />
                <span>Cinema</span>
              </motion.button>
              <motion.button
                type="button"
                whileTap={{ scale: 0.94 }}
                onClick={() => setHeroMode("reel")}
                className={`fluid-surface fluid-crimson inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[10px] uppercase tracking-wider transition-colors ${
                  heroMode === "reel"
                    ? "bg-crimson text-chalk font-semibold"
                    : "text-zinc-300 hover:text-chalk"
                }`}
              >
                <Play className="h-3 w-3 fill-current" />
                <span>Floor Vibe</span>
              </motion.button>
            </div>
          </div>

          {/* Uncluttered Center Headline */}
          <div className="relative z-10 mx-auto w-full max-w-7xl my-auto px-4 sm:px-8 py-6 sm:py-10">
            <div className="max-w-4xl">
              <p className="hero-stagger font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-zinc-300 mb-3">
                {GYM_INFO.est} • {GYM_INFO.category}
              </p>
              <h1
                aria-label="Forge Your Power At Chitaipur"
                className="hero-stagger font-display text-[2.85rem] leading-[0.9] sm:text-[5.5rem] lg:text-[7rem] font-extrabold uppercase tracking-[-0.02em] text-chalk"
              >
                <span className="block whitespace-nowrap">Forge Your Power</span>

                <span
                  aria-live="polite"
                  className="mt-0.5 flex items-center min-h-[1.05em] whitespace-nowrap"
                >
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-chalk via-zinc-200 to-crimson-bright">
                    {visibleAccent}
                  </span>
                  <motion.span
                    aria-hidden="true"
                    animate={{ opacity: [1, 0.15, 1] }}
                    transition={{ duration: 0.9, repeat: Infinity, ease: "easeInOut" }}
                    className="ml-1.5 inline-block h-[0.78em] w-[3px] sm:w-[4px] rounded-full bg-crimson-bright"
                  />
                </span>
              </h1>
            </div>
          </div>

          {/* Clean Bottom Action Row */}
          <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-8 pb-22 md:pb-9">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-5">
              <p className="hero-stagger max-w-sm text-sm sm:text-base leading-relaxed text-zinc-300">
                Unisex strength, cardio &amp; coaching sanctuary in Varanasi.
              </p>

              <div className="hero-stagger flex flex-wrap items-center gap-3">
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.95 }}
                  onClick={() => openTrialModal("1-on-1 Trial & Floor Assessment")}
                  data-cursor="BOOK"
                  className="fluid-surface fluid-chalk inline-flex items-center gap-2.5 rounded-full bg-crimson px-6 py-3.5 font-mono text-xs font-bold uppercase tracking-[0.14em] text-chalk shadow-[0_10px_28px_rgba(220,38,38,0.45)] transition-colors"
                >
                  <span>Start Free Trial</span>
                  <span className="h-1.5 w-1.5 rounded-full bg-current" />
                </motion.button>

                <motion.button
                  type="button"
                  whileTap={{ scale: 0.95 }}
                  onClick={() => scrollTo("#zones")}
                  data-cursor="EXPLORE"
                  className="fluid-surface fluid-crimson inline-flex items-center gap-2 rounded-full border border-white/25 bg-black/65 px-5 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-chalk hover:border-crimson transition-colors"
                >
                  <span>Explore Floor</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </motion.button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Minimal Varanasi Contact & Info Strip */}
      <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8 mt-3 sm:mt-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-white/10 overflow-hidden rounded-[1.5rem] border border-white/12 bg-obsidian shadow-lg">
          <a
            href={GYM_INFO.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="fluid-surface fluid-card-dark group flex flex-col justify-center px-5 py-4 text-chalk transition-colors"
          >
            <span className="inline-flex items-center gap-1.5 font-mono text-[9.5px] uppercase tracking-[0.18em] text-zinc-400">
              <MapPin className="h-3 w-3 text-crimson-bright" />
              Location
            </span>
            <span className="mt-1.5 text-sm font-medium text-chalk truncate">
              Opp. Gyandeep Academy, Chitaipur
            </span>
          </a>

          <div className="fluid-surface fluid-card-dark flex flex-col justify-center px-5 py-4 text-chalk">
            <span className="inline-flex items-center gap-1.5 font-mono text-[9.5px] uppercase tracking-[0.18em] text-zinc-400">
              <Clock className="h-3 w-3 text-crimson-bright" />
              Open Daily
            </span>
            <span className="mt-1.5 text-sm font-medium text-chalk">
              05:30 AM – 10:00 PM
            </span>
          </div>

          <div className="fluid-surface fluid-card-dark flex flex-col justify-center px-5 py-4 text-chalk">
            <span className="inline-flex items-center gap-1.5 font-mono text-[9.5px] uppercase tracking-[0.18em] text-zinc-400">
              <PhoneCall className="h-3 w-3 text-crimson-bright" />
              Direct Desk
            </span>
            <div className="mt-1.5 flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-sm font-medium text-chalk">
              {GYM_INFO.phones.map((ph, idx) => (
                <span key={ph} className="inline-flex items-center gap-2.5">
                  {idx > 0 && <span className="text-zinc-600">/</span>}
                  <a
                    href={`tel:${ph.replace(/\s+/g, "")}`}
                    className="hover:text-crimson-bright transition-colors whitespace-nowrap"
                  >
                    {ph}
                  </a>
                </span>
              ))}
            </div>
          </div>

          <a
            href={GYM_INFO.googleReviewsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="fluid-surface fluid-card-dark group flex flex-col justify-center px-5 py-4 text-chalk transition-colors"
          >
            <span className="inline-flex items-center gap-1.5 font-mono text-[9.5px] uppercase tracking-[0.18em] text-zinc-400">
              <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
              Google Rating
            </span>
            <span className="mt-1.5 text-sm font-medium text-chalk">
              4.6 ★ • 101 Reviews
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
