"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, AnimatePresence } from "motion/react";
import { Sliders, CheckCircle2, ArrowUpRight, Flame, MapPin } from "lucide-react";
import ScrollTypeText from "./ScrollTypeText";
import { SPLIT_BLUEPRINTS } from "@/data/gymData";
import { useGym } from "./SmoothScrollProvider";

gsap.registerPlugin(ScrollTrigger);

const GOALS = Object.keys(SPLIT_BLUEPRINTS);
const DAYS_OPTIONS = [3, 4, 5, 6];

export default function SplitPlannerSection() {
  const { openTrialModal } = useGym();
  const sectionRef = useRef(null);
  const frameRef = useRef(null);
  const [goal, setGoal] = useState("Muscle Gain");
  const [days, setDays] = useState(5);

  useEffect(() => {
    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add("(min-width: 768px)", () => {
        gsap.fromTo(
          ".split-left",
          { x: -30, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.65,
            ease: "power3.out",
            clearProps: "all",
            scrollTrigger: {
              trigger: frameRef.current,
              start: "top 85%",
              once: true,
            },
          }
        );
        gsap.fromTo(
          ".split-right",
          { x: 30, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.65,
            ease: "power3.out",
            clearProps: "all",
            scrollTrigger: {
              trigger: frameRef.current,
              start: "top 85%",
              once: true,
            },
          }
        );
      });

      mm.add("(max-width: 767px)", () => {
        gsap.fromTo(
          ".split-left, .split-right",
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.55,
            stagger: 0.1,
            ease: "power3.out",
            clearProps: "all",
            scrollTrigger: {
              trigger: frameRef.current,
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

  const blueprint = SPLIT_BLUEPRINTS[goal];
  const dailySchedule = blueprint.splits[days];

  return (
    <section
      id="split-lab"
      ref={sectionRef}
      className="bg-bone-grid relative py-16 sm:py-24 px-4 sm:px-6 lg:px-8 border-t border-black/10 overflow-x-clip"
    >
      <div className="mx-auto max-w-7xl">
        <div
          ref={frameRef}
          className="overflow-hidden rounded-[2rem] bg-obsidian text-chalk border border-black/15 shadow-2xl p-6 sm:p-10 lg:p-12 will-change-transform"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Interactive Controls */}
            <div className="split-left lg:col-span-5 space-y-6">
              <div>
                <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-crimson-bright">
                  <Sliders className="h-3.5 w-3.5" />
                  Interactive Split Lab
                </span>
                <h2 className="mt-2 font-display text-4xl sm:text-5xl font-extrabold uppercase leading-[0.95] tracking-tight text-chalk">
                  Build Your Weekly Split
                </h2>
                <p className="mt-2.5 text-sm text-zinc-400">
                  Pick your goal and weekly schedule.
                </p>
              </div>

              {/* Goal Selector */}
              <div>
                <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-400 mb-2.5">
                  01 / Select Primary Goal
                </span>
                <div className="grid grid-cols-2 gap-2">
                  {GOALS.map((g) => {
                    const active = goal === g;
                    return (
                      <motion.button
                        key={g}
                        type="button"
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setGoal(g)}
                        className={`fluid-surface fluid-crimson relative rounded-xl border px-3.5 py-3 text-left font-mono text-[11px] uppercase tracking-wider transition-colors ${
                          active
                            ? "border-crimson bg-crimson/20 text-chalk font-bold"
                            : "border-white/10 bg-obsidian-soft text-zinc-400 hover:border-crimson hover:text-chalk"
                        }`}
                      >
                        <span>{g}</span>
                      </motion.button>
                    );
                  })}
                </div>
              </div>

              {/* Days Selector */}
              <div>
                <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-400 mb-2.5">
                  02 / Training Days Per Week
                </span>
                <div className="grid grid-cols-4 gap-2">
                  {DAYS_OPTIONS.map((d) => {
                    const active = days === d;
                    return (
                      <motion.button
                        key={d}
                        type="button"
                        whileTap={{ scale: 0.93 }}
                        onClick={() => setDays(d)}
                        className={`fluid-surface fluid-crimson relative rounded-xl border py-3 text-center font-display text-2xl font-bold transition-colors ${
                          active
                            ? "border-crimson bg-crimson text-chalk shadow-[0_6px_18px_rgba(220,38,38,0.4)]"
                            : "border-white/10 bg-obsidian-soft text-zinc-400 hover:border-crimson hover:text-chalk"
                        }`}
                      >
                        <span>{d}D</span>
                      </motion.button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Live Generated Blueprint */}
            <div className="split-right lg:col-span-7 rounded-[1.5rem] border border-white/12 bg-obsidian-card p-5 sm:p-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${goal}-${days}`}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.24 }}
                >
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
                    <div>
                      <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-crimson-bright">
                        Recommended Protocol • {days} Days / Week
                      </span>
                      <h3 className="mt-1 font-display text-3xl sm:text-4xl font-extrabold uppercase text-chalk">
                        <ScrollTypeText
                          text={blueprint.headline}
                          retriggerKey={`${goal}-${days}`}
                          speed={20}
                        />
                      </h3>
                    </div>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider text-zinc-300">
                      <Flame className="h-3.5 w-3.5 text-crimson-bright" />
                      {goal}
                    </span>
                  </div>

                  {/* Schedule Breakdown */}
                  <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {dailySchedule.map((item, idx) => (
                      <motion.div
                        key={item}
                        initial={{ opacity: 0, x: -8 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.04 }}
                        className="fluid-surface fluid-card-dark flex items-start gap-2.5 rounded-xl border border-white/8 bg-obsidian p-3.5"
                      >
                        <CheckCircle2 className="h-4 w-4 text-crimson-bright shrink-0 mt-0.5" />
                        <span className="text-xs sm:text-sm text-zinc-200 font-medium">
                          {item}
                        </span>
                      </motion.div>
                    ))}
                  </div>

                  {/* Zone & Nutrition Telemetry */}
                  <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3 rounded-2xl border border-white/10 bg-black/40 p-4">
                    <div>
                      <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-zinc-400">
                        <MapPin className="h-3 w-3 text-crimson-bright" />
                        Primary Floor Zone
                      </span>
                      <p className="mt-1 text-xs sm:text-sm font-medium text-chalk">
                        {blueprint.recommendedZone}
                      </p>
                    </div>
                    <div>
                      <span className="font-mono text-[10px] uppercase tracking-widest text-zinc-400 block">
                        Diet Consultation Cue
                      </span>
                      <p className="mt-1 text-xs sm:text-sm font-medium text-zinc-300">
                        {blueprint.calorieCue}
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 flex justify-end">
                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.94 }}
                      onClick={() => openTrialModal(`${goal} (${days}-Day Split)`)}
                      data-cursor="LOCK SPLIT"
                      className="fluid-surface fluid-chalk inline-flex items-center gap-2 rounded-full bg-crimson px-6 py-3 font-mono text-xs font-bold uppercase tracking-[0.14em] text-chalk shadow-[0_8px_24px_rgba(220,38,38,0.4)] transition-colors"
                    >
                      <span>Lock This Split</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </motion.button>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
