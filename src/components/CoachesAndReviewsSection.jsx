"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, AnimatePresence } from "motion/react";
import { ChevronLeft, ChevronRight, Star, ShieldCheck, Quote } from "lucide-react";
import { DARK_BLUR_DATA_URL, GOOGLE_REVIEWS, GYM_INFO } from "@/data/gymData";

gsap.registerPlugin(ScrollTrigger);

const COACHING_PILLARS = [
  {
    code: "01",
    title: "Assisted Spotting & Form",
    role: "Strength Floor Mentors",
    detail: "Active spotting on heavy compound lifts, bar path cues, and beginner machine setup.",
    image: "/gym3.webp",
  },
  {
    code: "02",
    title: "Safe Unisex Atmosphere",
    role: "Gents & Ladies Coaching",
    detail: "Respectful, supportive training floor where female and male athletes train comfortably.",
    image: "/gym2.webp",
  },
  {
    code: "03",
    title: "Practical Diet Roadmaps",
    role: "Fat Loss & Weight Gain",
    detail: "Real Indian home-food macro guidance built around your Chitaipur routine—no gimmicks.",
    image: "/gym5.webp",
  },
  {
    code: "04",
    title: "Combat & Stamina Drills",
    role: "Conditioning Specialists",
    detail: "Structured USI heavy-bag intervals, battle ropes, and turf finishers for athletic endurance.",
    image: "/gym6.webp",
  },
];

export default function CoachesAndReviewsSection() {
  const sectionRef = useRef(null);
  const ghostRef = useRef(null);
  const reviewBoxRef = useRef(null);
  const [reviewIdx, setReviewIdx] = useState(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (ghostRef.current) {
        gsap.fromTo(
          ghostRef.current,
          { xPercent: -12 },
          {
            xPercent: 10,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      }

      gsap.fromTo(
        ".reviews-head-fade",
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          ease: "power3.out",
          clearProps: "all",
          scrollTrigger: {
            trigger: ".reviews-head-fade",
            start: "top 88%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        ".pillar-card-anim",
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.55,
          stagger: 0.06,
          ease: "power3.out",
          clearProps: "all",
          scrollTrigger: {
            trigger: ".pillars-grid-wrap",
            start: "top 88%",
            once: true,
          },
        }
      );

      if (reviewBoxRef.current) {
        gsap.fromTo(
          reviewBoxRef.current,
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            ease: "power3.out",
            clearProps: "all",
            scrollTrigger: {
              trigger: reviewBoxRef.current,
              start: "top 88%",
              once: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const stepReview = (dir) => {
    setReviewIdx((prev) => (prev + dir + GOOGLE_REVIEWS.length) % GOOGLE_REVIEWS.length);
  };

  const currentReview = GOOGLE_REVIEWS[reviewIdx];

  return (
    <section
      id="reviews"
      ref={sectionRef}
      className="bg-obsidian relative py-12 sm:py-16 px-4 sm:px-6 lg:px-8 text-chalk overflow-hidden"
    >
      {/* Left-to-Right Drifting Ghost Typography */}
      <div
        ref={ghostRef}
        aria-hidden="true"
        className="pointer-events-none select-none whitespace-nowrap font-display text-[4.5rem] sm:text-[7.5rem] lg:text-[10rem] font-extrabold uppercase leading-none tracking-tight text-chalk/[0.05] mb-3"
      >
        STANDARDS • COACHING • 101 REVIEWS •
      </div>

      <div className="mx-auto max-w-7xl">
        {/* Coaching Pillars Header */}
        <div className="reviews-head-fade text-center max-w-2xl mx-auto">
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-crimson-bright">
            Coaching Standards
          </span>
          <h2 className="mt-2 font-display text-4xl sm:text-6xl font-extrabold uppercase tracking-tight text-chalk">
            The Standards Behind Every Rep
          </h2>
          <p className="mt-3 text-sm sm:text-base text-zinc-400">
            On-floor coaching across every morning and evening batch.
          </p>
        </div>

        {/* 4-Card Coaching Pillars Grid / Mobile Swipe Strip */}
        <div className="pillars-grid-wrap mt-7 flex md:grid md:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4 overflow-x-auto md:overflow-visible snap-x snap-mandatory no-scrollbar pb-2 md:pb-0">
          {COACHING_PILLARS.map((pillar) => (
            <div
              key={pillar.code}
              data-cursor-rotate="true"
              className="pillar-card-anim fluid-surface fluid-card-subtle group relative snap-center shrink-0 w-[78vw] sm:w-[44vw] md:w-auto overflow-hidden rounded-[1.5rem] border border-white/12 bg-obsidian-card"
            >
              <div className="relative h-56 w-full overflow-hidden">
                <Image
                  src={pillar.image}
                  alt={pillar.title}
                  fill
                  quality={82}
                  decoding="async"
                  placeholder="blur"
                  blurDataURL={DARK_BLUR_DATA_URL}
                  sizes="(max-width: 768px) 78vw, 300px"
                  className="object-cover transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian-card via-obsidian-card/30 to-transparent" />
                <span className="absolute left-4 top-4 rounded-full border border-white/15 bg-black/75 px-2.5 py-1 font-mono text-[10px] text-crimson-bright">
                  {pillar.code}
                </span>
              </div>
              <div className="p-5">
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-400">
                  {pillar.role}
                </span>
                <h3 className="mt-1 font-display text-2xl font-bold uppercase text-chalk">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-zinc-400">{pillar.detail}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Google Reviews Carousel (Dojo Testimonial Inspiration + Mobile Swipe) */}
        <div
          ref={reviewBoxRef}
          className="mt-10 sm:mt-14 rounded-[2rem] border border-white/12 bg-obsidian-soft p-5 sm:p-9 text-center relative overflow-hidden"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-0 -translate-x-1/2 h-48 w-96 rounded-full"
            style={{
              background:
                "radial-gradient(circle, rgba(220,38,38,0.14) 0%, rgba(220,38,38,0) 70%)",
            }}
          />

          <div className="relative z-10 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5">
            <ShieldCheck className="h-4 w-4 text-emerald-400" />
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-chalk">
              {GYM_INFO.rating} ★ Rated Across {GYM_INFO.reviewCount} Google Reviews
            </span>
          </div>

          <div className="relative z-10 mx-auto mt-8 max-w-3xl min-h-[160px] flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={reviewIdx}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.2}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -50) stepReview(1);
                  if (info.offset.x > 50) stepReview(-1);
                }}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.25 }}
                className="cursor-grab active:cursor-grabbing"
              >
                <Quote className="mx-auto h-7 w-7 text-crimson/70 mb-4" />
                <p className="font-display text-2xl sm:text-4xl font-bold uppercase leading-[1.15] tracking-tight text-chalk">
                  &ldquo;{currentReview.quote}&rdquo;
                </p>

                <div className="mt-5 flex flex-col items-center gap-1">
                  <div className="flex items-center gap-0.5 text-amber-400">
                    {[...Array(currentReview.rating)].map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-amber-400" />
                    ))}
                  </div>
                  <span className="mt-1 font-mono text-xs font-semibold uppercase tracking-widest text-chalk">
                    — {currentReview.name}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                    {currentReview.tag}
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Controls */}
          <div className="relative z-10 mt-7 flex items-center justify-center gap-4">
            <motion.button
              type="button"
              whileTap={{ scale: 0.9 }}
              aria-label="Previous review"
              onClick={() => stepReview(-1)}
              className="fluid-surface fluid-crimson inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-chalk hover:border-crimson transition-colors"
            >
              <ChevronLeft className="h-4 w-4" />
            </motion.button>

            <div className="flex items-center gap-1.5">
              {GOOGLE_REVIEWS.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  aria-label={`Review ${idx + 1}`}
                  onClick={() => setReviewIdx(idx)}
                  className={`h-1.5 rounded-full transition-all ${
                    idx === reviewIdx ? "w-6 bg-crimson" : "w-1.5 bg-white/25"
                  }`}
                />
              ))}
            </div>

            <motion.button
              type="button"
              whileTap={{ scale: 0.9 }}
              aria-label="Next review"
              onClick={() => stepReview(1)}
              className="fluid-surface fluid-crimson inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-chalk hover:border-crimson transition-colors"
            >
              <ChevronRight className="h-4 w-4" />
            </motion.button>
          </div>
        </div>
      </div>
    </section>
  );
}
