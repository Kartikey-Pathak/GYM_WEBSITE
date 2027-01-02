"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, AnimatePresence } from "motion/react";
import { Plus, Minus, ArrowUpRight, MapPin, PhoneCall, Clock } from "lucide-react";
import ScrollTypeText from "./ScrollTypeText";
import { DARK_BLUR_DATA_URL, FAQ_ITEMS, GYM_INFO } from "@/data/gymData";
import { useGym } from "./SmoothScrollProvider";

gsap.registerPlugin(ScrollTrigger);

export default function FaqAndCtaSection() {
  const { openTrialModal, scrollTo } = useGym();
  const faqSectionRef = useRef(null);
  const ctaSectionRef = useRef(null);
  const ctaBgRef = useRef(null);
  const [openIdx, setOpenIdx] = useState(0);

  useEffect(() => {
    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add("(min-width: 768px)", () => {
        gsap.fromTo(
          ".faq-row-anim",
          { x: -20, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.5,
            stagger: 0.05,
            ease: "power3.out",
            clearProps: "all",
            scrollTrigger: {
              trigger: faqSectionRef.current,
              start: "top 85%",
              once: true,
            },
          }
        );

        gsap.fromTo(
          ".faq-preview-anim",
          { x: 24, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.65,
            ease: "power3.out",
            clearProps: "all",
            scrollTrigger: {
              trigger: faqSectionRef.current,
              start: "top 85%",
              once: true,
            },
          }
        );

        if (ctaBgRef.current && ctaSectionRef.current) {
          gsap.fromTo(
            ctaBgRef.current,
            { yPercent: -12, scale: 1.08 },
            {
              yPercent: 12,
              scale: 1.02,
              ease: "none",
              scrollTrigger: {
                trigger: ctaSectionRef.current,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            }
          );
        }
      });

      mm.add("(max-width: 767px)", () => {
        gsap.fromTo(
          ".faq-row-anim, .faq-preview-anim",
          { y: 18, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.5,
            stagger: 0.04,
            ease: "power3.out",
            clearProps: "all",
            scrollTrigger: {
              trigger: faqSectionRef.current,
              start: "top 88%",
              once: true,
            },
          }
        );
      });

      gsap.fromTo(
        ".cta-reveal-anim",
        { y: 26, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          ease: "power3.out",
          clearProps: "all",
          scrollTrigger: {
            trigger: ctaSectionRef.current,
            start: "top 86%",
            once: true,
          },
        }
      );
    });

    return () => {
      mm.revert();
      ctx.revert();
    };
  }, []);

  const activeFaq = FAQ_ITEMS[openIdx] ?? FAQ_ITEMS[0];

  return (
    <>
      {/* Split FAQ + Visual Stack (Wellcore & Dojo Inspiration) */}
      <section
        id="faq"
        ref={faqSectionRef}
        className="bg-bone-grid relative py-12 sm:py-16 px-4 sm:px-6 lg:px-8 border-t border-black/10 overflow-x-clip"
      >
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-crimson font-semibold">
                FAQ • Varanasi Desk
              </span>
              <h2 className="mt-2 font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold uppercase leading-[0.95] tracking-tight text-obsidian">
                Everything Before Your First Rep
              </h2>
            </div>

            <p className="max-w-xs text-sm text-zinc-600">
              Quick answers before your first session.
            </p>
          </div>

          <div className="mt-7 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
            {/* Accordion */}
            <div className="lg:col-span-7 divide-y divide-black/12 border-y border-black/12">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openIdx === idx;
                return (
                  <div key={item.q} className="faq-row-anim py-3.5 sm:py-4">
                    <button
                      type="button"
                      onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                      className="group flex w-full items-center justify-between gap-4 text-left"
                    >
                      <span className="font-sans text-base sm:text-lg font-semibold text-obsidian group-hover:text-crimson transition-colors">
                        {item.q}
                      </span>
                      <span
                        className={`fluid-surface fluid-crimson inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors ${
                          isOpen
                            ? "border-crimson bg-crimson text-chalk"
                            : "border-black/15 bg-white text-obsidian group-hover:border-crimson group-hover:text-chalk"
                        }`}
                      >
                        {isOpen ? <Minus className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.24 }}
                          className="overflow-hidden"
                        >
                          <p className="pt-3 pr-10 text-sm leading-relaxed text-zinc-600">
                            {item.a}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>

            {/* Dynamic Photo Stack synced with Active FAQ (Wellcore Inspiration) */}
            <div className="faq-preview-anim lg:col-span-5">
              <div className="relative overflow-hidden rounded-[1.75rem] bg-obsidian text-chalk border border-black/15 shadow-xl aspect-[4/3] sm:aspect-[5/4]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeFaq.previewImage}
                    initial={{ opacity: 0, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.35 }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={activeFaq.previewImage}
                      alt={activeFaq.previewLabel}
                      fill
                      quality={82}
                      decoding="async"
                      placeholder="blur"
                      blurDataURL={DARK_BLUR_DATA_URL}
                      sizes="(max-width: 1024px) 100vw, 480px"
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/20 to-transparent" />
                  </motion.div>
                </AnimatePresence>

                <div className="relative z-10 flex h-full flex-col justify-end p-5 sm:p-6">
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-crimson-bright">
                    Chitaipur Floor Preview
                  </span>
                  <p className="mt-1 font-display text-2xl font-bold uppercase text-chalk">
                    {activeFaq.previewLabel}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Full-Bleed Trial CTA Banner (Dojo Martial Arts Inspiration) */}
      <section
        ref={ctaSectionRef}
        className="relative overflow-hidden bg-obsidian text-chalk py-14 sm:py-20 px-4 sm:px-6 lg:px-8 border-t border-white/10"
      >
        <div ref={ctaBgRef} className="absolute inset-0 opacity-35 will-change-transform">
          <Image
            src="/gym8.webp"
            alt="Powerhouse Gym Varanasi Training Floor"
            fill
            quality={75}
            decoding="async"
            placeholder="blur"
            blurDataURL={DARK_BLUR_DATA_URL}
            sizes="100vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-obsidian/75" />
        </div>

        <div className="cta-reveal-anim relative z-10 mx-auto max-w-4xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/75 px-4 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-crimson-bright">
            Chitaipur Chauraha • Varanasi 221106
          </span>
          <h2 className="mt-5 font-display text-5xl sm:text-7xl font-extrabold uppercase leading-[0.9] tracking-tight text-chalk">
            <ScrollTypeText text="Try Your First Session On Us" speed={26} />
          </h2>
          <p className="mx-auto mt-3 max-w-md text-sm sm:text-base text-zinc-300">
            Opposite Gyandeep Academy, Chitaipur Chauraha, Varanasi.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <motion.button
              type="button"
              whileTap={{ scale: 0.94 }}
              onClick={() => openTrialModal("Claim Free Trial Pass")}
              data-cursor="CLAIM"
              className="fluid-surface fluid-chalk inline-flex items-center gap-2.5 rounded-full bg-crimson px-7 py-4 font-mono text-xs font-bold uppercase tracking-[0.16em] text-chalk shadow-[0_12px_32px_rgba(220,38,38,0.5)] transition-colors"
            >
              <span>Claim Free Trial</span>
              <ArrowUpRight className="h-4 w-4" />
            </motion.button>

            <a
              href={GYM_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="fluid-surface fluid-crimson inline-flex items-center gap-2 rounded-full border border-white/25 bg-black/75 px-6 py-4 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-chalk hover:border-crimson transition-colors"
            >
              <MapPin className="h-4 w-4 text-crimson-bright" />
              <span>Open Google Maps</span>
            </a>
          </div>
        </div>
      </section>

      {/* Architectural Footer */}
      <footer className="bg-[#070708] text-chalk border-t border-white/10 pt-10 pb-24 md:pb-8 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-white/10">
            <div className="md:col-span-5">
              <div className="flex items-center gap-3">
                <div className="relative h-12 w-12 overflow-hidden rounded-full border border-crimson/70">
                  <Image
                    src="/logo.jpeg"
                    alt="Powerhouse Gym Badge"
                    fill
                    sizes="48px"
                    className="object-cover"
                  />
                </div>
                <div>
                  <h3 className="font-display text-3xl font-extrabold uppercase tracking-wider text-chalk leading-none">
                    POWERHOUSE <span className="text-crimson">GYM</span>
                  </h3>
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-400 mt-1">
                    {GYM_INFO.motto}
                  </p>
                </div>
              </div>

              <p className="mt-5 max-w-sm text-sm leading-relaxed text-zinc-400">
                {GYM_INFO.category} in Varanasi offering cardio, strength training, powerlifting,
                fat loss, weight gain, and practical diet consultation.
              </p>

              <div className="mt-5 flex items-center gap-3">
                <a
                  href={GYM_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="fluid-surface fluid-crimson inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 font-mono text-[11px] uppercase tracking-wider text-zinc-200 hover:border-crimson hover:text-chalk transition-colors"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-3.5 w-3.5 text-crimson-bright"
                    aria-hidden="true"
                  >
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                  </svg>
                  {GYM_INFO.instagram}
                </a>
              </div>
            </div>

            <div className="md:col-span-3 space-y-3">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500 block">
                Navigate
              </span>
              {[
                { label: "About Powerhouse", href: "#philosophy" },
                { label: "Floor Zones", href: "#zones" },
                { label: "Training Programs", href: "#programs" },
                { label: "Split Lab", href: "#split-lab" },
                { label: "Member Reviews", href: "#reviews" },
                { label: "FAQ", href: "#faq" },
              ].map((link) => (
                <button
                  key={link.label}
                  type="button"
                  onClick={() => scrollTo(link.href)}
                  className="block text-sm text-zinc-300 hover:text-crimson-bright transition-colors"
                >
                  {link.label}
                </button>
              ))}
            </div>

            <div className="md:col-span-4 space-y-4">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500 block">
                Visit & Contact
              </span>
              <a
                href={GYM_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-2.5 text-sm text-zinc-300 hover:text-chalk transition-colors"
              >
                <MapPin className="h-4 w-4 text-crimson-bright shrink-0 mt-1" />
                <span>{GYM_INFO.address}</span>
              </a>

              <div className="flex items-start gap-2.5 text-sm text-zinc-300">
                <Clock className="h-4 w-4 text-crimson-bright shrink-0 mt-1" />
                <span>{GYM_INFO.hours}</span>
              </div>

              <div className="flex items-start gap-2.5 text-sm text-zinc-300">
                <PhoneCall className="h-4 w-4 text-crimson-bright shrink-0 mt-1" />
                <div className="flex flex-wrap gap-x-4 gap-y-1">
                  {GYM_INFO.phones.map((ph) => (
                    <a
                      key={ph}
                      href={`tel:${ph.replace(/\s+/g, "")}`}
                      className="hover:text-crimson-bright transition-colors"
                    >
                      {ph}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 font-mono text-[11px] text-zinc-500">
            <span>© 2026 POWERHOUSE GYM • CHITAIPUR, VARANASI</span>
            <span>4.6 ★ GOOGLE RATED (101 REVIEWS) • ESTD. 2024</span>
          </div>
        </div>
      </footer>
    </>
  );
}
