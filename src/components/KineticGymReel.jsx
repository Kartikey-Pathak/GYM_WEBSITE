"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useMotionValue } from "motion/react";
import { Play, Pause, Zap, ChevronLeft, ChevronRight, Film, MoveHorizontal } from "lucide-react";
import { DARK_BLUR_DATA_URL } from "@/data/gymData";

export const CINEMA_SCENES = [
  {
    id: "01",
    label: "ROPE ENGINE",
    title: "Explosive Conditioning",
    subtitle: "High-output battle ropes & anaerobic power",
    image: "/hero-athlete.jpg",
  },
  {
    id: "02",
    label: "HEAVY SQUAT",
    title: "Raw Barbell Architecture",
    subtitle: "Deep rack mechanics & spotted progression",
    image: "/cinema-squat.jpg",
  },
  {
    id: "03",
    label: "KETTLEBELL",
    title: "Unisex Athletic Drive",
    subtitle: "Posterior chain power & metabolic conditioning",
    image: "/cinema-kettlebell.jpg",
  },
  {
    id: "04",
    label: "COMBAT BAG",
    title: "Strike & Stamina Studio",
    subtitle: "Heavy leather rounds & rotational power",
    image: "/cinema-boxing.jpg",
  },
  {
    id: "05",
    label: "IRON RACK",
    title: "Precision Dumbbell Run",
    subtitle: "Knurled steel crafted for hypertrophy",
    image: "/cinema-dumbbells.jpg",
  },
  {
    id: "06",
    label: "DEADLIFT LOCK",
    title: "Integrity. Discipline.",
    subtitle: "Chalk, steel, and zero shortcuts",
    image: "/iron-craft.jpg",
  },
];

/**
 * KineticGymReel
 * - variant="background": Pure GPU CSS Ken Burns & crossfade backdrop (auto-pauses offscreen)
 * - variant="showcase": Draggable & swipeable reel player with chapter scrubber & pace toggle
 */
export default function KineticGymReel({ variant = "showcase" }) {
  const containerRef = useRef(null);
  const [inView, setInView] = useState(true);
  const [sceneIdx, setSceneIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [fastCut, setFastCut] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const dragX = useMotionValue(0);

  const durationMs = fastCut ? 2400 : 4200;

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.05 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const stepScene = useCallback((dir) => {
    setSceneIdx((prev) => (prev + dir + CINEMA_SCENES.length) % CINEMA_SCENES.length);
  }, []);

  useEffect(() => {
    if (!isPlaying || !inView || isDragging) return;
    const timer = setInterval(() => {
      setSceneIdx((prev) => (prev + 1) % CINEMA_SCENES.length);
    }, durationMs);
    return () => clearInterval(timer);
  }, [isPlaying, inView, isDragging, durationMs]);

  const current = CINEMA_SCENES[sceneIdx];
  const nextScene = CINEMA_SCENES[(sceneIdx + 1) % CINEMA_SCENES.length];
  const prevScene = CINEMA_SCENES[(sceneIdx - 1 + CINEMA_SCENES.length) % CINEMA_SCENES.length];

  if (variant === "background") {
    return (
      <div ref={containerRef} className="relative h-full w-full overflow-hidden bg-obsidian">
        <AnimatePresence mode="sync">
          <motion.div
            key={current.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.9 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7, ease: "easeInOut" }}
            className="absolute inset-0"
          >
            <div
              className={`relative h-full w-full ${
                inView ? "animate-ken-burns" : "animate-ken-burns-paused"
              }`}
            >
              <Image
                src={current.image}
                alt={current.title}
                fill
                priority
                draggable={false}
                sizes="(max-width: 768px) 100vw, 1280px"
                className="object-cover object-center select-none"
              />
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="relative overflow-hidden rounded-[1.75rem] sm:rounded-[2.25rem] border border-white/15 bg-obsidian text-chalk shadow-[0_24px_70px_rgba(10,10,11,0.32)] select-none"
    >
      {/* Interactive Drag & Swipe Cinema Viewport */}
      <div
        data-cursor="DRAG"
        className="relative aspect-[4/5] sm:aspect-[16/9] w-full overflow-hidden"
      >
        <motion.div
          style={{ x: dragX }}
          drag="x"
          dragConstraints={{ left: -160, right: 160 }}
          dragElastic={0.28}
          dragSnapToOrigin
          onDragStart={() => setIsDragging(true)}
          onDragEnd={(_, info) => {
            setIsDragging(false);
            if (info.offset.x < -38 || info.velocity.x < -240) {
              stepScene(1);
            } else if (info.offset.x > 38 || info.velocity.x > 240) {
              stepScene(-1);
            }
          }}
          className="absolute inset-0 z-[2] cursor-grab active:cursor-grabbing touch-pan-y"
        >
          <AnimatePresence mode="sync">
            <motion.div
              key={current.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: fastCut ? 0.35 : 0.7, ease: "easeInOut" }}
              className="absolute inset-0"
            >
              <div
                className={`relative h-full w-full ${
                  isPlaying && inView && !isDragging
                    ? "animate-ken-burns"
                    : "animate-ken-burns-paused"
                }`}
              >
                <Image
                  src={current.image}
                  alt={current.title}
                  fill
                  loading="eager"
                  quality={82}
                  placeholder="blur"
                  blurDataURL={DARK_BLUR_DATA_URL}
                  draggable={false}
                  sizes="(max-width: 768px) 100vw, 1280px"
                  className="object-cover object-center pointer-events-none select-none"
                />
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Background pre-warming of adjacent scenes when reel is in view for instant cuts/drags */}
          {inView && (
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-0 -z-10">
              <Image
                src={nextScene.image}
                alt=""
                fill
                loading="eager"
                quality={82}
                sizes="(max-width: 768px) 100vw, 1280px"
              />
              <Image
                src={prevScene.image}
                alt=""
                fill
                loading="eager"
                quality={82}
                sizes="(max-width: 768px) 100vw, 1280px"
              />
            </div>
          )}
        </motion.div>

        {/* Anamorphic Vignette */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/20 to-obsidian/65 z-[6]" />

        {/* Top Film HUD */}
        <div className="pointer-events-none relative z-10 flex flex-wrap items-center justify-between gap-2.5 p-4 sm:p-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/75 px-3.5 py-1.5">
            <Film className="h-3.5 w-3.5 text-crimson-bright" />
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-chalk">
              Powerhouse Reel • Drag To Cut
            </span>
          </div>

          <div
            onPointerDown={(e) => e.stopPropagation()}
            className="pointer-events-auto flex items-center gap-2"
          >
            <motion.button
              type="button"
              whileTap={{ scale: 0.92 }}
              onClick={() => setFastCut((v) => !v)}
              className={`fluid-surface fluid-crimson inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider transition-colors ${
                fastCut
                  ? "border-crimson bg-crimson text-chalk font-bold"
                  : "border-white/20 bg-black/75 text-zinc-300 hover:border-crimson hover:text-chalk"
              }`}
            >
              <Zap className="h-3 w-3" />
              <span>{fastCut ? "Hype Cut 1.6x" : "Cinema 1x"}</span>
            </motion.button>

            <motion.button
              type="button"
              whileTap={{ scale: 0.9 }}
              onClick={() => setIsPlaying((p) => !p)}
              aria-label={isPlaying ? "Pause cinema reel" : "Play cinema reel"}
              className="fluid-surface fluid-crimson inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-black/75 text-chalk hover:border-crimson transition-colors"
            >
              {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
            </motion.button>
          </div>
        </div>

        {/* Center Drag Feedback Badge */}
        {isDragging && (
          <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center">
            <div className="inline-flex items-center gap-2 rounded-full bg-crimson/90 px-4 py-2 font-mono text-[11px] font-bold uppercase tracking-widest text-chalk shadow-xl">
              <MoveHorizontal className="h-4 w-4" />
              <span>Release To Switch Scene</span>
            </div>
          </div>
        )}

        {/* Bottom Overlay Scene Title & Prev/Next */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 p-4 sm:p-7">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
              >
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-crimson-bright">
                  SCENE {current.id} / 0{CINEMA_SCENES.length} — {current.label}
                </span>
                <h3 className="mt-1 font-display text-3xl sm:text-5xl font-extrabold uppercase leading-none text-chalk">
                  {current.title}
                </h3>
                <p className="mt-1.5 text-xs sm:text-sm text-zinc-300">{current.subtitle}</p>
              </motion.div>
            </AnimatePresence>

            <div
              onPointerDown={(e) => e.stopPropagation()}
              className="pointer-events-auto flex items-center gap-2 self-end"
            >
              <motion.button
                type="button"
                whileTap={{ scale: 0.9 }}
                aria-label="Previous scene"
                onClick={() => stepScene(-1)}
                className="fluid-surface fluid-crimson inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/75 text-chalk hover:border-crimson transition-colors"
              >
                <ChevronLeft className="h-4 w-4" />
              </motion.button>
              <motion.button
                type="button"
                whileTap={{ scale: 0.9 }}
                aria-label="Next scene"
                onClick={() => stepScene(1)}
                className="fluid-surface fluid-crimson inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/75 text-chalk hover:border-crimson transition-colors"
              >
                <ChevronRight className="h-4 w-4" />
              </motion.button>
            </div>
          </div>

          {/* Interactive 6-Scene Progress Scrubber */}
          <div
            onPointerDown={(e) => e.stopPropagation()}
            className="pointer-events-auto mt-5 grid grid-cols-3 sm:grid-cols-6 gap-2"
          >
            {CINEMA_SCENES.map((scene, idx) => {
              const active = idx === sceneIdx;
              return (
                <button
                  key={scene.id}
                  type="button"
                  onClick={() => setSceneIdx(idx)}
                  className="group text-left py-1"
                >
                  <div className="h-1 w-full overflow-hidden rounded-full bg-white/15">
                    {active ? (
                      <motion.div
                        key={`${scene.id}-${isPlaying}-${fastCut}-${inView}`}
                        initial={{ width: "0%" }}
                        animate={{ width: isPlaying && inView ? "100%" : "45%" }}
                        transition={{ duration: durationMs / 1000, ease: "linear" }}
                        className="h-full bg-crimson"
                      />
                    ) : (
                      <div
                        className={`h-full transition-colors ${
                          idx < sceneIdx ? "w-full bg-white/45" : "w-0 bg-transparent"
                        }`}
                      />
                    )}
                  </div>
                  <span
                    className={`mt-1.5 block font-mono text-[9px] uppercase tracking-wider truncate transition-colors ${
                      active ? "text-chalk font-bold" : "text-zinc-400 group-hover:text-zinc-200"
                    }`}
                  >
                    {scene.id} {scene.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
