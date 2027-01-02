"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, AnimatePresence } from "motion/react";
import { ChevronDown, ArrowUpRight, Flame, Clock, Users } from "lucide-react";
import ScrollTypeText from "./ScrollTypeText";
import { DARK_BLUR_DATA_URL, TRAINING_PROGRAMS } from "@/data/gymData";
import { useGym } from "./SmoothScrollProvider";

gsap.registerPlugin(ScrollTrigger);

export default function ProgramsSection() {
  const { openTrialModal, scrollTo } = useGym();
  const containerRef = useRef(null);
  const ghostRef = useRef(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const [expandedId, setExpandedId] = useState("01");

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (ghostRef.current) {
        gsap.fromTo(
          ghostRef.current,
          { xPercent: -8 },
          {
            xPercent: 10,
            ease: "none",
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      }

      TRAINING_PROGRAMS.forEach((prog, idx) => {
        const card = document.getElementById(`program-card-${prog.id}`);
        if (!card) return;
        ScrollTrigger.create({
          trigger: card,
          start: "top 48%",
          end: "bottom 48%",
          onEnter: () => setActiveIdx(idx),
          onEnterBack: () => setActiveIdx(idx),
        });

        gsap.fromTo(
          card,
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            ease: "power3.out",
            clearProps: "all",
            scrollTrigger: {
              trigger: card,
              start: "top 88%",
              once: true,
            },
          }
        );
      });
    }, containerRef);

    return () => {
      ctx.revert();
    };
  }, []);

  useEffect(() => {
    const t = setTimeout(() => ScrollTrigger.refresh(), 320);
    return () => clearTimeout(t);
  }, [expandedId]);

  const jumpToProgram = (id, idx) => {
    setActiveIdx(idx);
    scrollTo(`#program-card-${id}`);
  };

  return (
    <section
      id="programs"
      ref={containerRef}
      className="bg-obsidian-grid relative py-12 sm:py-16 px-4 sm:px-6 lg:px-8 text-chalk border-t border-white/10 overflow-x-clip"
    >
      {/* Left-to-Right Drifting Ghost Typography */}
      <div
        ref={ghostRef}
        aria-hidden="true"
        className="pointer-events-none select-none whitespace-nowrap font-display text-[4.5rem] sm:text-[7.5rem] lg:text-[10rem] font-extrabold uppercase leading-none tracking-tight text-chalk/[0.05] mb-4"
      >
        TRAINING PROGRAMS • HYPERTROPHY • IRON •
      </div>

      <div className="mx-auto max-w-7xl">
        {/* Mobile Sticky Program Quick-Nav */}
        <div className="lg:hidden mb-8">
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-crimson-bright">
            Structured Training Tracks
          </span>
          <h2 className="mt-1.5 font-display text-4xl sm:text-5xl font-extrabold uppercase tracking-tight text-chalk">
            <ScrollTypeText text="Programs Built For Results" speed={26} />
          </h2>

          <div className="mt-4 flex gap-2 overflow-x-auto no-scrollbar pb-1">
            {TRAINING_PROGRAMS.map((prog, idx) => {
              const active = activeIdx === idx;
              return (
                <motion.button
                  key={prog.id}
                  type="button"
                  whileTap={{ scale: 0.94 }}
                  onClick={() => jumpToProgram(prog.id, idx)}
                  className={`fluid-surface fluid-crimson shrink-0 rounded-full px-3.5 py-2 font-mono text-[10px] uppercase tracking-wider transition-colors ${
                    active
                      ? "bg-crimson text-chalk font-bold"
                      : "border border-white/15 bg-white/5 text-zinc-400 hover:text-chalk"
                  }`}
                >
                  <span>{prog.id} • {prog.name.split(" ")[0]}</span>
                </motion.button>
              );
            })}
          </div>

          <motion.button
            type="button"
            whileTap={{ scale: 0.95 }}
            onClick={() => openTrialModal("Program Counseling")}
            className="fluid-surface fluid-chalk mt-4 inline-flex items-center gap-2 rounded-full bg-crimson px-5 py-2.5 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-chalk shadow-[0_6px_18px_rgba(220,38,38,0.35)]"
          >
            <span>Consult With A Coach</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </motion.button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Desktop Sticky Left Index */}
          <aside className="hidden lg:block lg:col-span-5 lg:sticky lg:top-20 lg:self-start">
            <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-crimson-bright">
              <span className="h-1.5 w-1.5 rounded-full bg-crimson" />
              Structured Training Tracks
            </span>
            <h2 className="mt-2 font-display text-5xl xl:text-6xl font-extrabold uppercase leading-[0.92] tracking-tight text-chalk">
              <ScrollTypeText text="Programs" speed={42} />
            </h2>
            <p className="mt-2.5 max-w-sm text-sm leading-relaxed text-zinc-400">
              Structured training tracks paired with live floor coaching.
            </p>

            <div className="mt-5 space-y-0.5 border-l border-white/12 pl-4">
              {TRAINING_PROGRAMS.map((prog, idx) => {
                const active = activeIdx === idx;
                return (
                  <button
                    key={prog.id}
                    type="button"
                    onClick={() => jumpToProgram(prog.id, idx)}
                    className={`group flex w-full items-center justify-between gap-3 py-1.5 text-left transition-all ${
                      active ? "text-chalk translate-x-1" : "text-zinc-500 hover:text-zinc-200"
                    }`}
                  >
                    <span className="flex items-center gap-2.5 min-w-0">
                      <span
                        className={`font-mono text-[11px] shrink-0 ${
                          active ? "text-crimson-bright font-bold" : "text-zinc-600"
                        }`}
                      >
                        {prog.id}
                      </span>
                      <span className="font-display text-lg xl:text-xl font-bold uppercase tracking-wide truncate">
                        {prog.name}
                      </span>
                    </span>
                    <span
                      className={`h-1.5 shrink-0 rounded-full transition-all ${
                        active ? "bg-crimson w-7" : "bg-white/10 w-5 group-hover:bg-white/30"
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            <motion.button
              type="button"
              whileTap={{ scale: 0.95 }}
              onClick={() => openTrialModal("Program Counseling")}
              className="fluid-surface fluid-chalk mt-5 inline-flex items-center gap-2 rounded-full bg-crimson px-5 py-3 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-chalk shadow-[0_8px_24px_rgba(220,38,38,0.4)] transition-colors"
            >
              <span>Consult With A Coach</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </motion.button>
          </aside>

          {/* Scrolling Program Cards */}
          <div className="lg:col-span-7 space-y-5 sm:space-y-6">
            {TRAINING_PROGRAMS.map((prog) => {
              const isOpen = expandedId === prog.id;
              return (
                <article
                  key={prog.id}
                  id={`program-card-${prog.id}`}
                  className="fluid-surface fluid-card-dark overflow-hidden rounded-[1.75rem] border border-white/12 bg-obsidian-card shadow-2xl"
                >
                  {/* Image Header */}
                  <div className="relative h-56 sm:h-68 w-full overflow-hidden">
                    <Image
                      src={prog.image}
                      alt={prog.name}
                      fill
                      quality={82}
                      decoding="async"
                      placeholder="blur"
                      blurDataURL={DARK_BLUR_DATA_URL}
                      sizes="(max-width: 1024px) 100vw, 680px"
                      className="object-cover object-center transition-transform duration-700 hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-obsidian-card via-obsidian-card/30 to-black/40" />

                    <div className="relative z-10 flex items-center justify-between p-5">
                      <span className="rounded-full border border-white/15 bg-black/75 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-chalk">
                        PROGRAM {prog.id}
                      </span>
                      <span className="rounded-full bg-crimson px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-chalk">
                        {prog.badge}
                      </span>
                    </div>
                  </div>

                  {/* Body */}
                  <div className="p-5 sm:p-7">
                    <h3 className="font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-chalk">
                      {prog.name}
                    </h3>

                    <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 font-mono text-[11px] text-zinc-400">
                      <span className="inline-flex items-center gap-1.5">
                        <Users className="h-3.5 w-3.5 text-crimson-bright" />
                        {prog.audience}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Clock className="h-3.5 w-3.5 text-crimson-bright" />
                        {prog.schedule}
                      </span>
                    </div>

                    <p className="mt-4 text-sm sm:text-base leading-relaxed text-zinc-300">
                      {prog.summary}
                    </p>

                    {/* Focus Tags & Intensity Meter */}
                    <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-y border-white/10 py-4">
                      <div className="flex flex-wrap gap-1.5">
                        {prog.focus.map((f) => (
                          <span
                            key={f}
                            className="rounded-full border border-white/12 bg-white/5 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-zinc-200"
                          >
                            {f}
                          </span>
                        ))}
                      </div>

                      <div className="flex items-center gap-2.5 min-w-[140px]">
                        <Flame className="h-3.5 w-3.5 text-crimson-bright shrink-0" />
                        <div className="h-1.5 flex-1 rounded-full bg-white/10 overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${prog.intensity}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, ease: "easeOut" }}
                            className="h-full rounded-full bg-gradient-to-r from-crimson to-amber-500"
                          />
                        </div>
                        <span className="font-mono text-[10px] text-zinc-300">
                          {prog.intensity}%
                        </span>
                      </div>
                    </div>

                    {/* Interactive Expandable Session Blueprint */}
                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                      <motion.button
                        type="button"
                        whileTap={{ scale: 0.96 }}
                        onClick={() => setExpandedId(isOpen ? null : prog.id)}
                        className="fluid-surface fluid-crimson inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-200 hover:border-crimson hover:text-chalk transition-colors"
                      >
                        <span>{isOpen ? "Hide Blueprint" : "Session Blueprint"}</span>
                        <ChevronDown
                          className={`h-3.5 w-3.5 transition-transform duration-300 ${
                            isOpen ? "rotate-180" : ""
                          }`}
                        />
                      </motion.button>

                      <motion.button
                        type="button"
                        whileTap={{ scale: 0.94 }}
                        onClick={() => openTrialModal(prog.name)}
                        className="fluid-surface fluid-chalk inline-flex items-center gap-1.5 rounded-full bg-crimson px-4 py-2 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-chalk transition-colors"
                      >
                        <span>Try Program</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </motion.button>
                    </div>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.28 }}
                          className="overflow-hidden"
                        >
                          <div className="mt-4 rounded-2xl border border-white/10 bg-obsidian p-4 space-y-2">
                            {prog.blueprint.map((step, idx) => (
                              <div key={step} className="flex items-start gap-2.5 text-xs text-zinc-300">
                                <span className="font-mono text-[10px] text-crimson-bright mt-0.5">
                                  0{idx + 1}
                                </span>
                                <span>{step}</span>
                              </div>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
