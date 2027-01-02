"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "motion/react";
import { Play, Pause, Volume2, VolumeX, ArrowUpRight, Star } from "lucide-react";
import KineticGymReel from "./KineticGymReel";
import ScrollTypeText from "./ScrollTypeText";
import { useGym } from "./SmoothScrollProvider";
import { FLOOR_VIDEOS, VIDEO_CHAPTERS, DARK_BLUR_DATA_URL } from "@/data/gymData";

gsap.registerPlugin(ScrollTrigger);

export default function ManifestoAndVideoSection() {
  const { openTrialModal } = useGym();
  const sectionRef = useRef(null);
  const ghostLeftRef = useRef(null);
  const ghostRightRef = useRef(null);
  const reelWrapRef = useRef(null);
  const dualLeftRef = useRef(null);
  const dualRightRef = useRef(null);
  const parallaxImgRef = useRef(null);
  const videoRef = useRef(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [activeClipIdx, setActiveClipIdx] = useState(0);
  const [activeChapter, setActiveChapter] = useState(0);

  const activeClip = FLOOR_VIDEOS[activeClipIdx];

  useEffect(() => {
    const mm = gsap.matchMedia();

    const ctx = gsap.context(() => {
      if (ghostLeftRef.current) {
        gsap.fromTo(
          ghostLeftRef.current,
          { xPercent: 4 },
          {
            xPercent: -18,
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

      if (ghostRightRef.current) {
        gsap.fromTo(
          ghostRightRef.current,
          { xPercent: -18 },
          {
            xPercent: 6,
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

      // Manifesto statement clean one-shot reveal
      gsap.fromTo(
        ".manifesto-fade",
        { y: 26, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "all",
          scrollTrigger: {
            trigger: ".manifesto-fade",
            start: "top 88%",
            once: true,
          },
        }
      );

      // Widescreen Reel clean entrance
      if (reelWrapRef.current) {
        gsap.fromTo(
          reelWrapRef.current,
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            ease: "power3.out",
            clearProps: "all",
            scrollTrigger: {
              trigger: reelWrapRef.current,
              start: "top 88%",
              once: true,
            },
          }
        );
      }

      // Dual-lens split entrance
      mm.add("(min-width: 768px)", () => {
        if (dualLeftRef.current) {
          gsap.fromTo(
            dualLeftRef.current,
            { x: -32, opacity: 0 },
            {
              x: 0,
              opacity: 1,
              duration: 0.7,
              ease: "power3.out",
              clearProps: "all",
              scrollTrigger: {
                trigger: dualLeftRef.current,
                start: "top 88%",
                once: true,
              },
            }
          );
        }
        if (dualRightRef.current) {
          gsap.fromTo(
            dualRightRef.current,
            { x: 32, opacity: 0 },
            {
              x: 0,
              opacity: 1,
              duration: 0.7,
              ease: "power3.out",
              clearProps: "all",
              scrollTrigger: {
                trigger: dualRightRef.current,
                start: "top 88%",
                once: true,
              },
            }
          );
        }
        if (parallaxImgRef.current) {
          gsap.fromTo(
            parallaxImgRef.current,
            { y: -16 },
            {
              y: 16,
              ease: "none",
              scrollTrigger: {
                trigger: parallaxImgRef.current,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            }
          );
        }
      });

      mm.add("(max-width: 767px)", () => {
        if (dualLeftRef.current && dualRightRef.current) {
          gsap.fromTo(
            [dualLeftRef.current, dualRightRef.current],
            { y: 24, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.55,
              stagger: 0.1,
              ease: "power3.out",
              clearProps: "all",
              scrollTrigger: {
                trigger: dualLeftRef.current,
                start: "top 90%",
                once: true,
              },
            }
          );
        }
      });
    }, sectionRef);

    return () => {
      mm.revert();
      ctx.revert();
    };
  }, []);

  // Auto-pause the heavy facility tour video whenever it leaves the viewport
  useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (isPlaying && vid.paused) {
            vid.play().catch(() => {});
          }
        } else if (!vid.paused) {
          vid.pause();
        }
      },
      { threshold: 0.1 }
    );
    obs.observe(vid);
    return () => obs.disconnect();
  }, [isPlaying]);

  const togglePlay = () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      vid.play();
      setIsPlaying(true);
    } else {
      vid.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const vid = videoRef.current;
    if (!vid) return;
    vid.muted = !vid.muted;
    setIsMuted(vid.muted);
  };

  const jumpToChapter = (idx, time) => {
    const vid = videoRef.current;
    setActiveChapter(idx);
    if (!vid) return;
    vid.currentTime = time;
    if (vid.paused) {
      vid.play();
      setIsPlaying(true);
    }
  };

  const selectClip = (idx) => {
    setActiveClipIdx(idx);
    setActiveChapter(0);
    setIsPlaying(true);
    requestAnimationFrame(() => {
      const vid = videoRef.current;
      if (vid) {
        vid.load();
        vid.play().catch(() => {});
      }
    });
  };

  return (
    <section
      id="philosophy"
      ref={sectionRef}
      className="bg-bone-grid relative overflow-hidden py-12 sm:py-16 px-4 sm:px-6 lg:px-8 border-t border-black/10"
    >
      {/* Opposing Scrubbed Ghost Typography */}
      <div className="mb-3 space-y-0.5 overflow-hidden pointer-events-none select-none" aria-hidden="true">
        <div
          ref={ghostLeftRef}
          className="whitespace-nowrap font-display text-[4rem] sm:text-[7rem] lg:text-[9.5rem] font-extrabold uppercase leading-[0.9] tracking-tight text-obsidian/[0.06]"
        >
          INTEGRITY • DISCIPLINE • CONSISTENCY •
        </div>
        <div
          ref={ghostRightRef}
          className="whitespace-nowrap font-display text-[4rem] sm:text-[7rem] lg:text-[9.5rem] font-extrabold uppercase leading-[0.9] tracking-tight text-obsidian/[0.05]"
        >
          VARANASI • STRENGTH • CONDITIONING •
        </div>
      </div>

      <div className="mx-auto max-w-7xl">
        {/* Editorial Split Statement */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="manifesto-fade lg:col-span-4">
            <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-crimson font-semibold">
              <span className="h-1.5 w-1.5 rounded-full bg-crimson" />
              <ScrollTypeText text="About Powerhouse" speed={34} />
            </span>
            <p className="mt-3 font-mono text-xs uppercase tracking-wider text-zinc-600">
              Chitaipur Chauraha • Varanasi 221106
            </p>
          </div>

          <div className="lg:col-span-8">
            <h2 className="manifesto-fade font-sans text-2xl sm:text-4xl lg:text-[2.65rem] font-semibold leading-[1.15] tracking-tight text-obsidian">
              A focused unisex training space in Chitaipur—built around heavy iron, guided cardio,
              and real daily progress.
            </h2>

            <div className="manifesto-fade mt-7 flex flex-wrap items-center gap-5">
              <div className="inline-flex items-center gap-3 rounded-full border border-black/10 bg-white/80 px-4 py-2 shadow-sm">
                <div className="flex items-center gap-0.5 text-amber-500">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-amber-500" />
                  ))}
                </div>
                <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-obsidian">
                  4.6 ★ • 101 Verified Google Reviews
                </span>
              </div>

              <motion.button
                type="button"
                whileTap={{ scale: 0.95 }}
                onClick={() => openTrialModal("Gym Orientation & Consultation")}
                data-cursor="BOOK"
                className="fluid-surface fluid-obsidian inline-flex items-center gap-2 rounded-full bg-crimson px-5 py-2.5 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-chalk shadow-md transition-colors"
              >
                <span>Book Floor Tour</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </motion.button>
            </div>
          </div>
        </div>

        {/* Widescreen Interactive Cinema Reel */}
        <div ref={reelWrapRef} className="mt-8 sm:mt-11 will-change-transform">
          <KineticGymReel variant="showcase" />
        </div>

        {/* Dual-Lens Feature: Real Chitaipur Video Tour + Iron Craft Editorial Shot */}
        <div className="mt-5 sm:mt-6 grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5 items-stretch">
          {/* Interactive Real Floor Tour Video Card */}
          <div
            ref={dualLeftRef}
            className="lg:col-span-7 relative overflow-hidden rounded-[1.75rem] bg-obsidian text-chalk border border-black/15 shadow-xl flex flex-col justify-between min-h-[430px] sm:min-h-[520px]"
          >
            <video
              key={activeClip.id}
              ref={videoRef}
              src={activeClip.src}
              poster={activeClip.poster}
              preload="none"
              loop
              muted={isMuted}
              playsInline
              className="absolute inset-0 h-full w-full object-cover opacity-85"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/20 to-obsidian/65" />

            {/* Top Video Controls & Clip Selector */}
            <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 p-4 sm:p-6">
              <div className="inline-flex items-center rounded-full border border-white/15 bg-black/75 p-1">
                {FLOOR_VIDEOS.map((clip, idx) => {
                  const active = idx === activeClipIdx;
                  return (
                    <motion.button
                      key={clip.id}
                      type="button"
                      whileTap={{ scale: 0.94 }}
                      onClick={() => selectClip(idx)}
                      className={`fluid-surface fluid-crimson rounded-full px-3 py-1 font-mono text-[9.5px] uppercase tracking-wider transition-colors ${
                        active
                          ? "bg-crimson text-chalk font-bold"
                          : "text-zinc-300 hover:text-chalk"
                      }`}
                    >
                      <span>{clip.label}</span>
                    </motion.button>
                  );
                })}
              </div>

              <div className="flex items-center gap-2">
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.9 }}
                  onClick={togglePlay}
                  aria-label={isPlaying ? "Pause video" : "Play video"}
                  className="fluid-surface fluid-crimson inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/75 text-chalk hover:border-crimson transition-colors"
                >
                  {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                </motion.button>
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.9 }}
                  onClick={toggleMute}
                  aria-label={isMuted ? "Unmute video" : "Mute video"}
                  className="fluid-surface fluid-crimson inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/75 text-chalk hover:border-crimson transition-colors"
                >
                  {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                </motion.button>
              </div>
            </div>

            {/* Bottom Interactive Chapter Pills / Clip Caption */}
            <div className="relative z-10 p-4 sm:p-6">
              {activeClip.hasChapters ? (
                <>
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-300 mb-2">
                    Chapter — {VIDEO_CHAPTERS[activeChapter].caption}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {VIDEO_CHAPTERS.map((chap, idx) => {
                      const active = activeChapter === idx;
                      return (
                        <motion.button
                          key={chap.label}
                          type="button"
                          whileTap={{ scale: 0.93 }}
                          onClick={() => jumpToChapter(idx, chap.time)}
                          className={`fluid-surface fluid-crimson rounded-full px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-wider transition-all ${
                            active
                              ? "bg-crimson text-chalk font-bold shadow-[0_4px_14px_rgba(220,38,38,0.45)]"
                              : "border border-white/20 bg-black/60 text-zinc-300 hover:border-crimson"
                          }`}
                        >
                          <span>{chap.label}</span>
                        </motion.button>
                      );
                    })}
                  </div>
                </>
              ) : (
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-crimson-bright block">
                    Chitaipur Floor Reel
                  </span>
                  <p className="mt-1 text-sm font-medium text-chalk">{activeClip.caption}</p>
                </div>
              )}
            </div>
          </div>

          {/* Right Editorial Iron Craft Card */}
          <div
            ref={dualRightRef}
            className="fluid-surface fluid-card-photo lg:col-span-5 relative overflow-hidden rounded-[1.75rem] bg-obsidian text-chalk border border-black/15 shadow-xl min-h-[380px] sm:min-h-[520px] flex flex-col justify-end"
          >
            <div ref={parallaxImgRef} className="absolute inset-0 will-change-transform">
              <Image
                src="/iron-craft.jpg"
                alt="Chalked hands gripping knurled Olympic barbell at Powerhouse Gym"
                fill
                quality={82}
                decoding="async"
                placeholder="blur"
                blurDataURL={DARK_BLUR_DATA_URL}
                sizes="(max-width: 1024px) 100vw, 480px"
                className="object-cover object-center opacity-90"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/30 to-transparent" />

            <div className="relative z-10 p-6 sm:p-8">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-crimson-bright">
                RAW IRON STANDARD
              </span>
              <h3 className="mt-2 font-display text-3xl sm:text-4xl font-extrabold uppercase leading-none text-chalk">
                <ScrollTypeText text="Zero Ego. Pure Coaching." speed={28} />
              </h3>
              <p className="mt-2 text-sm text-zinc-300 leading-relaxed">
                Every lift spotted, cued, and scaled from first-time lifters to PR chasers.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Continuous Velocity Strip (Pure GPU CSS Marquee) */}
      <div className="mt-10 sm:mt-14 border-y border-black/12 bg-obsidian py-3 overflow-hidden">
        <div className="animate-marquee flex w-max items-center gap-8 whitespace-nowrap">
          {[...Array(2)].map((_, loopIdx) => (
            <div key={loopIdx} className="flex items-center gap-8">
              {[
                "PERSONAL TRAINING",
                "CARDIO & HIIT",
                "STRENGTH TRAINING",
                "FAT LOSS",
                "WEIGHT GAIN",
                "POWER LIFTING",
                "DIET CONSULTATION",
                "GENTS & LADIES UNISEX",
              ].map((tag) => (
                <span key={`${loopIdx}-${tag}`} className="flex items-center gap-8">
                  <span className="font-display text-xl sm:text-2xl font-bold uppercase tracking-wider text-chalk">
                    {tag}
                  </span>
                  <span className="h-2 w-2 rounded-full bg-crimson" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
