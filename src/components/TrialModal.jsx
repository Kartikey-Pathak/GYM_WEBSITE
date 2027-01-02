"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { X, CheckCircle2, MessageCircle, PhoneCall, MapPin } from "lucide-react";
import { useGym } from "./SmoothScrollProvider";
import { GYM_INFO } from "@/data/gymData";

const SLOTS = [
  { id: "Morning", label: "Morning", time: "5:30 – 10 AM" },
  { id: "Midday", label: "Midday", time: "10 AM – 4 PM" },
  { id: "Evening", label: "Evening", time: "4 – 10 PM" },
  { id: "Anytime", label: "Anytime", time: "5:30 AM – 10 PM" },
];

export default function TrialModal() {
  const { isTrialOpen, closeTrialModal, selectedProgram } = useGym();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [slot, setSlot] = useState(SLOTS[2].id);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!isTrialOpen) return;
    const onKey = (e) => {
      if (e.key === "Escape") {
        setSubmitted(false);
        closeTrialModal();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isTrialOpen, closeTrialModal]);

  const openWhatsAppWithDetails = () => {
    const activeSlot = SLOTS.find((s) => s.id === slot);
    const msg = encodeURIComponent(
      `Namaste Powerhouse Gym Varanasi! I'd like to book a Free Trial Pass.\nName: ${
        name.trim() || "Visitor"
      }\nPhone: ${phone.trim() || "Not shared"}\nFocus: ${selectedProgram}\nSlot: ${
        activeSlot ? `${activeSlot.label} (${activeSlot.time})` : slot
      }`
    );
    window.open(
      `https://wa.me/${GYM_INFO.whatsappDigits}?text=${msg}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    setSubmitted(true);
    openWhatsAppWithDetails();
  };

  const resetAndClose = () => {
    setSubmitted(false);
    closeTrialModal();
  };

  return (
    <AnimatePresence>
      {isTrialOpen && (
        <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-0 sm:p-4">
          {/* Lightweight Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={resetAndClose}
            className="absolute inset-0 bg-black/82"
          />

          {/* Minimal Modal / Mobile Bottom Sheet */}
          <motion.div
            initial={{ y: 36, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 36, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            drag="y"
            dragConstraints={{ top: 0, bottom: 0 }}
            dragElastic={{ top: 0, bottom: 0.4 }}
            onDragEnd={(_, info) => {
              if (info.offset.y > 100 || info.velocity.y > 450) {
                resetAndClose();
              }
            }}
            data-lenis-prevent
            className="relative z-10 flex flex-col w-full max-w-md min-h-[70svh] sm:min-h-0 max-h-[88svh] overflow-y-auto rounded-t-[2rem] sm:rounded-[2rem] border border-white/12 bg-[#0c0c0e] px-6 pt-5 pb-[max(1.75rem,env(safe-area-inset-bottom))] sm:p-7 text-chalk shadow-2xl"
          >
            {/* Mobile drag handle */}
            <div className="mx-auto mb-4 h-1 w-10 rounded-full bg-white/20 sm:hidden" />

            <button
              type="button"
              onClick={resetAndClose}
              aria-label="Close modal"
              className="fluid-surface fluid-crimson absolute right-5 top-5 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-zinc-300 hover:border-crimson hover:text-chalk transition-colors"
            >
              <X className="h-4 w-4" />
            </button>

            {!submitted ? (
              <>
                <div className="pr-10">
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-crimson-bright">
                    Free Trial • Chitaipur
                  </span>
                  <h3 className="mt-1.5 font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-chalk leading-none">
                    Book Your Session
                  </h3>
                  <p className="mt-1.5 font-mono text-[11px] text-zinc-400">
                    {selectedProgram}
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="mt-6 flex-1 flex flex-col justify-between gap-5">
                  <div className="space-y-4">
                    <input
                      type="text"
                      required
                      aria-label="Your Name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Full Name"
                      className="w-full rounded-xl border border-white/12 bg-white/[0.03] px-4 py-3.5 text-sm text-chalk placeholder:text-zinc-500 focus:border-crimson focus:outline-none transition-colors"
                    />

                    <input
                      type="tel"
                      required
                      aria-label="Mobile or WhatsApp Number"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="Mobile / WhatsApp (+91)"
                      className="w-full rounded-xl border border-white/12 bg-white/[0.03] px-4 py-3.5 text-sm text-chalk placeholder:text-zinc-500 focus:border-crimson focus:outline-none transition-colors"
                    />

                    <div>
                      <span className="block font-mono text-[9.5px] uppercase tracking-[0.18em] text-zinc-500 mb-2.5">
                        Preferred Slot
                      </span>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                        {SLOTS.map((item) => {
                          const active = slot === item.id;
                          return (
                            <motion.button
                              key={item.id}
                              type="button"
                              whileTap={{ scale: 0.96 }}
                              onClick={() => setSlot(item.id)}
                              className={`fluid-surface fluid-crimson rounded-xl border px-2.5 py-3 text-center transition-colors ${
                                active
                                  ? "border-crimson bg-crimson/20 text-chalk"
                                  : "border-white/10 bg-white/[0.02] text-zinc-400 hover:border-crimson hover:text-chalk"
                              }`}
                            >
                              <span className="block font-display text-sm font-bold uppercase tracking-wider">
                                {item.label}
                              </span>
                              <span className="block font-mono text-[9px] text-zinc-400 mt-0.5">
                                {item.time}
                              </span>
                            </motion.button>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3 pt-2">
                    <motion.button
                      type="submit"
                      whileTap={{ scale: 0.97 }}
                      className="fluid-surface fluid-chalk flex w-full items-center justify-center gap-2 rounded-full bg-emerald-600 py-3.5 px-5 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-white transition-colors"
                    >
                      <MessageCircle className="h-4 w-4" />
                      <span>Send to WhatsApp</span>
                    </motion.button>

                    <div className="grid grid-cols-2 gap-2">
                      {GYM_INFO.phones.map((ph) => (
                        <a
                          key={ph}
                          href={`tel:${ph.replace(/\s+/g, "")}`}
                          className="fluid-surface fluid-crimson flex items-center justify-center gap-1.5 rounded-full border border-white/14 bg-white/[0.03] py-2.5 px-3 font-mono text-[10px] tracking-wider text-zinc-300 hover:border-crimson hover:text-chalk transition-colors"
                        >
                          <PhoneCall className="h-3 w-3 text-crimson-bright shrink-0" />
                          <span>{ph.replace("+91 ", "")}</span>
                        </a>
                      ))}
                    </div>
                  </div>
                </form>
              </>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.22 }}
                className="flex-1 flex flex-col justify-between gap-6 py-1"
              >
                <div>
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                    <CheckCircle2 className="h-5 w-5" />
                  </div>
                  <h3 className="mt-3 font-display text-3xl font-extrabold uppercase text-chalk leading-none">
                    Pass Ready, {name}
                  </h3>
                  <p className="mt-1.5 text-xs text-zinc-400">
                    Sent via WhatsApp to +91 79059 09427. Show this pass at our reception desk.
                  </p>

                  <div className="mt-5 rounded-2xl border border-white/10 bg-white/[0.03] p-4 space-y-2.5 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[10px] text-zinc-500 uppercase">Focus</span>
                      <span className="font-medium text-chalk">{selectedProgram}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[10px] text-zinc-500 uppercase">Slot</span>
                      <span className="font-medium text-crimson-bright">{slot}</span>
                    </div>
                    <a
                      href={GYM_INFO.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-start gap-2 pt-2.5 border-t border-white/10 text-zinc-400 hover:text-chalk transition-colors"
                    >
                      <MapPin className="h-3.5 w-3.5 text-crimson-bright shrink-0 mt-0.5" />
                      <span>{GYM_INFO.shortAddress}, Varanasi</span>
                    </a>
                  </div>
                </div>

                <div className="space-y-2.5">
                  <button
                    type="button"
                    onClick={openWhatsAppWithDetails}
                    className="fluid-surface fluid-chalk flex w-full items-center justify-center gap-1.5 rounded-full bg-emerald-600 py-3 font-mono text-[11px] font-bold uppercase tracking-wider text-white"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    <span>Resend to WhatsApp</span>
                  </button>

                  <div className="grid grid-cols-2 gap-2">
                    {GYM_INFO.phones.map((ph) => (
                      <a
                        key={ph}
                        href={`tel:${ph.replace(/\s+/g, "")}`}
                        className="fluid-surface fluid-crimson flex items-center justify-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] py-2.5 font-mono text-[10.5px] tracking-wider text-chalk"
                      >
                        <PhoneCall className="h-3 w-3 text-crimson-bright shrink-0" />
                        <span>{ph.replace("+91 ", "")}</span>
                      </a>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
