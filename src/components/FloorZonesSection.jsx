"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, AnimatePresence, useInView } from "motion/react";
import { Expand, X, ChevronLeft, ChevronRight, Sparkles, MoveHorizontal } from "lucide-react";
import ScrollTypeText from "./ScrollTypeText";
import { DARK_BLUR_DATA_URL, FLOOR_ZONES } from "@/data/gymData";

gsap.registerPlugin(ScrollTrigger);

const CATEGORIES = [
  "All Zones",
  "Strength Floor",
  "Cardio Glassfront",
  "Free Weights",
  "Combat & Turf",
  "Front Lounge",
];

export default function FloorZonesSection() {
  const sectionRef = useRef(null);
  const gridRef = useRef(null);
  const gridInView = useInView(gridRef, { once: true, amount: 0.1 });
  const [selectedCat, setSelectedCat] = useState("All Zones");
  const [lightboxIdx, setLightboxIdx] = useState(null);

  useEffect(() => {
    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add("(min-width: 768px)", () => {
        gsap.fromTo(
          ".zones-head-left",
          { x: -32, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.65,
            ease: "power3.out",
            clearProps: "all",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 85%",
              once: true,
            },
          }
        );

        gsap.fromTo(
          ".zones-head-right",
          { x: 32, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.65,
            ease: "power3.out",
            clearProps: "all",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 85%",
              once: true,
            },
          }
        );
      });

      mm.add("(max-width: 767px)", () => {
        gsap.fromTo(
          ".zones-head-left, .zones-head-right",
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.55,
            stagger: 0.08,
            ease: "power3.out",
            clearProps: "all",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 88%",
              once: true,
            },
          }
        );
      });
    }, sectionRef);

    return () => {
      mm.revert();
      ctx.revert();
    };
  }, []);

  useEffect(() => {
    const t = setTimeout(() => ScrollTrigger.refresh(), 280);
    return () => clearTimeout(t);
  }, [selectedCat]);

  const filteredZones =
    selectedCat === "All Zones"
      ? FLOOR_ZONES
      : FLOOR_ZONES.filter((z) => z.category === selectedCat);

  const activeZone = lightboxIdx !== null ? filteredZones[lightboxIdx] : null;
  const nextZone =
    lightboxIdx !== null ? filteredZones[(lightboxIdx + 1) % filteredZones.length] : null;
  const prevZone =
    lightboxIdx !== null
      ? filteredZones[(lightboxIdx - 1 + filteredZones.length) % filteredZones.length]
      : null;
  const [isDraggingLightbox, setIsDraggingLightbox] = useState(false);

  const stepLightbox = useCallback(
    (dir) => {
      setLightboxIdx((prev) => {
        if (prev === null) return null;
        return (prev + dir + filteredZones.length) % filteredZones.length;
      });
    },
    [filteredZones.length]
  );

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKey = (e) => {
      if (e.key === "Escape") setLightboxIdx(null);
      if (e.key === "ArrowRight") stepLightbox(1);
      if (e.key === "ArrowLeft") stepLightbox(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxIdx, stepLightbox]);

  return (
    <section
      id="zones"
      ref={sectionRef}
      className="bg-bone-grid relative py-14 sm:py-20 px-4 sm:px-6 lg:px-8 overflow-x-clip"
    >
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="zones-head-left">
            <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-crimson font-semibold">
              <Sparkles className="h-3.5 w-3.5" />
              Inside Our Varanasi Facility
            </span>
            <h2 className="mt-2 font-display text-4xl sm:text-6xl font-extrabold uppercase leading-[0.95] tracking-tight text-obsidian">
              <ScrollTypeText text="Spacious Multi-Zone Floor" speed={26} />
            </h2>
          </div>

          <p className="zones-head-right max-w-xs text-sm text-zinc-600">
            Explore every zone of our Chitaipur Chauraha floor.
          </p>
        </div>

        {/* Filter Bar with Motion Shared Layout Pill */}
        <div className="mt-5 flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
          {CATEGORIES.map((cat) => {
            const active = selectedCat === cat;
            return (
              <motion.button
                key={cat}
                type="button"
                whileTap={{ scale: 0.94 }}
                onClick={() => {
                  setSelectedCat(cat);
                  setLightboxIdx(null);
                }}
                className={`fluid-surface fluid-obsidian fluid-obsidian-invert relative shrink-0 rounded-full px-4 py-2 font-mono text-[11px] uppercase tracking-[0.12em] transition-colors ${
                  active ? "text-chalk" : "text-zinc-700 bg-white/70 border border-black/10"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="zone-filter-pill"
                    transition={{ type: "spring", stiffness: 400, damping: 32 }}
                    className="absolute inset-0 z-[1] rounded-full bg-obsidian shadow-md"
                  />
                )}
                <span className="relative z-10">{cat}</span>
              </motion.button>
            );
          })}
        </div>

        {/* Mobile Horizontal Swipe Deck + Desktop Bento Grid with generous spacing */}
        <div
          ref={gridRef}
          className="zones-grid-wrap mt-8 flex md:grid md:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 lg:gap-7 overflow-x-auto md:overflow-visible snap-x snap-mandatory no-scrollbar pb-3 md:pb-0"
        >
          <AnimatePresence mode="popLayout">
            {filteredZones.map((zone, idx) => {
              const isWide = selectedCat === "All Zones" && (idx === 0 || idx === 3);
              return (
                <motion.article
                  key={`${selectedCat}-${zone.id}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={gridInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                  exit={{ opacity: 0, y: 10 }}
                  transition={{
                    duration: 0.65,
                    delay: Math.min(idx * 0.08, 0.65),
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  whileHover={{ y: -4 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setLightboxIdx(idx)}
                  data-cursor="VIEW ZONE"
                  className={`fluid-surface fluid-card-photo group relative snap-center shrink-0 w-[82vw] sm:w-[46vw] md:w-auto cursor-pointer overflow-hidden rounded-[1.5rem] bg-obsidian text-chalk border border-black/15 shadow-lg ${
                    isWide ? "lg:col-span-2 aspect-[16/11] md:aspect-[16/10]" : "aspect-[4/5]"
                  }`}
                >
                  <Image
                    src={zone.image}
                    alt={`${zone.title} at Powerhouse Gym Chitaipur Varanasi`}
                    fill
                    quality={82}
                    decoding="async"
                    placeholder="blur"
                    blurDataURL={DARK_BLUR_DATA_URL}
                    sizes="(max-width: 768px) 84vw, (max-width: 1200px) 45vw, 35vw"
                    className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/25 to-black/35" />

                  {/* Top Tag & Expand Icon */}
                  <div className="relative z-10 flex items-center justify-between p-5 sm:p-6">
                    <span className="rounded-full border border-white/20 bg-black/70 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-chalk">
                      {zone.tag}
                    </span>
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-black/70 text-chalk transition-transform duration-300 group-hover:scale-110 group-hover:bg-crimson group-hover:border-crimson">
                      <Expand className="h-3.5 w-3.5" />
                    </span>
                  </div>

                  {/* Bottom Details */}
                  <div className="absolute inset-x-0 bottom-0 z-10 p-5 sm:p-6">
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-crimson-bright">
                      {zone.category}
                    </span>
                    <h3 className="mt-1 font-display text-2xl sm:text-3xl font-extrabold uppercase leading-none text-chalk">
                      {zone.title}
                    </h3>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {zone.specs.slice(0, 2).map((spec) => (
                        <span
                          key={spec}
                          className="rounded-full bg-black/60 border border-white/15 px-3 py-1 font-mono text-[9px] uppercase tracking-wider text-zinc-200"
                        >
                          {spec}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Mobile Swipe Hint */}
        <p className="mt-3 md:hidden text-center font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500">
          Swipe sideways to tour all {filteredZones.length} zones • Tap to inspect
        </p>
      </div>

      {/* Interactive Draggable Lightbox Modal */}
      <AnimatePresence>
        {activeZone && (
          <div className="fixed inset-0 z-[95] flex items-center justify-center p-3 sm:p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setLightboxIdx(null)}
              className="absolute inset-0 bg-black/88"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 16 }}
              transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
              data-lenis-prevent
              className="relative z-10 w-full max-w-4xl overflow-hidden rounded-[2rem] border border-white/15 bg-obsidian text-chalk shadow-2xl select-none"
            >
              <button
                type="button"
                aria-label="Close lightbox"
                onPointerDown={(e) => e.stopPropagation()}
                onClick={() => setLightboxIdx(null)}
                className="fluid-surface fluid-crimson absolute right-3.5 top-3.5 sm:right-5 sm:top-5 z-30 inline-flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full border border-white/20 bg-black/75 text-chalk transition-colors"
              >
                <X className="h-4 w-4" />
              </button>

              <motion.div
                drag="x"
                dragConstraints={{ left: -120, right: 120 }}
                dragElastic={0.22}
                dragSnapToOrigin
                onDragStart={() => setIsDraggingLightbox(true)}
                onDragEnd={(_, info) => {
                  setIsDraggingLightbox(false);
                  if (info.offset.x < -36 || info.velocity.x < -220) {
                    stepLightbox(1);
                  } else if (info.offset.x > 36 || info.velocity.x > 220) {
                    stepLightbox(-1);
                  }
                }}
                className="grid grid-cols-1 md:grid-cols-12 items-stretch cursor-grab active:cursor-grabbing touch-none"
              >
                {/* Draggable Photo Stage */}
                <div
                  data-cursor="DRAG"
                  className="relative md:col-span-7 h-[220px] sm:h-[280px] md:h-auto md:min-h-[450px] overflow-hidden bg-black"
                >
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeZone.id}
                      initial={{ opacity: 0, scale: 1.02 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.22, ease: "easeOut" }}
                      className="absolute inset-0"
                    >
                      <Image
                        src={activeZone.image}
                        alt={activeZone.title}
                        fill
                        loading="eager"
                        fetchPriority="high"
                        quality={88}
                        placeholder="blur"
                        blurDataURL={DARK_BLUR_DATA_URL}
                        draggable={false}
                        sizes="(max-width: 768px) 100vw, 600px"
                        className="object-cover pointer-events-none select-none"
                      />
                    </motion.div>
                  </AnimatePresence>

                  {/* Pre-warm prev/next Lightbox images for instant drag transitions */}
                  {nextZone && prevZone && (
                    <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-0 -z-10">
                      <Image
                        src={nextZone.image}
                        alt=""
                        fill
                        loading="eager"
                        quality={88}
                        sizes="(max-width: 768px) 100vw, 600px"
                      />
                      <Image
                        src={prevZone.image}
                        alt=""
                        fill
                        loading="eager"
                        quality={88}
                        sizes="(max-width: 768px) 100vw, 600px"
                      />
                    </div>
                  )}

                  {/* Subtle Drag Hint Pill */}
                  <div className="pointer-events-none absolute left-3.5 bottom-3 z-10 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/75 px-3 py-1 font-mono text-[9.5px] uppercase tracking-wider text-zinc-200">
                    <MoveHorizontal className="h-3 w-3 text-crimson-bright" />
                    <span>{isDraggingLightbox ? "Release To Switch" : "Drag To Switch"}</span>
                  </div>
                </div>

                {/* Info Panel (Compact non-scrolling mobile alignment) */}
                <div className="md:col-span-5 p-4 sm:p-7 flex flex-col justify-between">
                  <div className="md:pr-10">
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-crimson-bright">
                      {activeZone.tag} • {activeZone.category}
                    </span>
                    <h3 className="mt-1.5 font-display text-2xl sm:text-4xl font-extrabold uppercase text-chalk leading-none">
                      {activeZone.title}
                    </h3>
                    <p className="mt-2 sm:mt-3 text-xs sm:text-sm leading-relaxed text-zinc-300">
                      {activeZone.description}
                    </p>
                    <div className="mt-3 sm:mt-4 border-t border-white/10 pt-3">
                      <span className="font-mono text-[9.5px] uppercase tracking-widest text-zinc-400 block mb-2">
                        Highlights
                      </span>
                      <div className="flex flex-wrap gap-1.5 md:flex-col md:gap-2">
                        {activeZone.specs.map((spec) => (
                          <div
                            key={spec}
                            className="inline-flex md:flex items-center gap-1.5 rounded-full md:rounded-none border border-white/12 md:border-0 bg-white/[0.04] md:bg-transparent px-2.5 py-1 md:p-0 text-[11px] md:text-xs text-zinc-200"
                          >
                            <span className="h-1.5 w-1.5 rounded-full bg-crimson shrink-0" />
                            <span>{spec}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div
                    onPointerDown={(e) => e.stopPropagation()}
                    className="mt-4 sm:mt-6 flex items-center justify-between pt-3 sm:pt-4 border-t border-white/10"
                  >
                    <span className="font-mono text-xs text-zinc-400">
                      {String(lightboxIdx + 1).padStart(2, "0")} / {String(filteredZones.length).padStart(2, "0")}
                    </span>
                    <div className="flex items-center gap-2">
                      <motion.button
                        type="button"
                        whileTap={{ scale: 0.9 }}
                        aria-label="Previous zone"
                        onClick={() => stepLightbox(-1)}
                        className="fluid-surface fluid-crimson inline-flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 hover:border-crimson transition-colors"
                      >
                        <ChevronLeft className="h-4 w-4" />
                      </motion.button>
                      <motion.button
                        type="button"
                        whileTap={{ scale: 0.9 }}
                        aria-label="Next zone"
                        onClick={() => stepLightbox(1)}
                        className="fluid-surface fluid-crimson inline-flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 hover:border-crimson transition-colors"
                      >
                        <ChevronRight className="h-4 w-4" />
                      </motion.button>
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
