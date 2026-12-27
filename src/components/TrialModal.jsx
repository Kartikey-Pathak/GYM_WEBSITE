"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { X, CheckCircle2, MessageCircle, PhoneCall, MapPin, Clock } from "lucide-react";
import { useGym } from "./SmoothScrollProvider";
import { GYM_INFO } from "@/data/gymData";

const SLOTS = ["Morning (5:30 – 10 AM)", "Midday (10 AM – 4 PM)", "Evening (4 – 10 PM)"];

export default function TrialModal() {
  const { isTrialOpen, closeTrialModal, selectedProgram } = useGym();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [slot, setSlot] = useState(SLOTS[2]);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    setSubmitted(true);
  };

  const handleWhatsApp = () => {
    const msg = encodeURIComponent(
      `Namaste Powerhouse Gym Varanasi! I'd like to book a Free Trial Pass.\nName: ${
        name || "Visitor"
      }\nPhone: ${phone || "Not shared"}\nGoal/Program: ${selectedProgram}\nPreferred Slot: ${slot}`
    );
    window.open(`https://wa.me/${GYM_INFO.whatsappDigits}?text=${msg}`, "_blank", "noopener,noreferrer");
  };

  const resetAndClose = () => {
    setSubmitted(false);
    closeTrialModal();
  };

  return (
    <AnimatePresence>
      {isTrialOpen && (
        <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-0 sm:p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={resetAndClose}
            className="absolute inset-0 bg-black/75 backdrop-blur-md"
          />

          {/* Modal / Mobile Bottom Sheet */}
          <motion.div
            initial={{ y: "100%", opacity: 0.6 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: "100%", opacity: 0 }}
            transition={{ type: "spring", stiffness: 340, damping: 32 }}
            drag="y"
            dragConstraints={{ top: 0, bottom: 0 }}
            dragElastic={{ top: 0, bottom: 0.45 }}
            onDragEnd={(_, info) => {
              if (info.offset.y > 110 || info.velocity.y > 500) {
                resetAndClose();
              }
            }}
            className="relative z-10 w-full max-w-lg rounded-t-[2rem] sm:rounded-[2rem] border border-white/15 bg-obsidian-soft p-6 sm:p-8 text-chalk shadow-2xl"
          >
            {/* Mobile drag handle */}
            <div className="mx-auto mb-5 h-1.5 w-12 rounded-full bg-white/20 sm:hidden" />

            <button
              type="button"
              onClick={resetAndClose}
              aria-label="Close modal"
              className="fluid-surface fluid-crimson absolute right-5 top-5 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-zinc-300 hover:border-crimson hover:text-chalk transition-colors"
            >
              <X className="h-4 w-4" />
            </button>

            {!submitted ? (
              <>
                <span className="inline-flex items-center gap-2 rounded-full border border-crimson/40 bg-crimson/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-crimson-bright">
                  Chitaipur Chauraha • Free Trial Pass
                </span>

                <h3 className="mt-3 font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-chalk">
                  Claim Your First Session
                </h3>
                <p className="mt-1.5 text-sm text-zinc-400">
                  Selected focus:{" "}
                  <span className="font-semibold text-chalk">{selectedProgram}</span>
                </p>

                <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                  <div>
                    <label className="block font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-400 mb-1.5">
                      Your Name
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Aarav Mishra"
                      className="w-full rounded-xl border border-white/15 bg-obsidian px-4 py-3 text-sm text-chalk placeholder:text-zinc-500 focus:border-crimson focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-400 mb-1.5">
                      Mobile / WhatsApp Number
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98XXX XXXXX"
                      className="w-full rounded-xl border border-white/15 bg-obsidian px-4 py-3 text-sm text-chalk placeholder:text-zinc-500 focus:border-crimson focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-400 mb-2">
                      Preferred Floor Slot
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                      {SLOTS.map((item) => {
                        const active = slot === item;
                        return (
                          <motion.button
                            key={item}
                            type="button"
                            whileTap={{ scale: 0.96 }}
                            onClick={() => setSlot(item)}
                            className={`fluid-surface fluid-crimson rounded-xl border px-3 py-2.5 text-left font-mono text-[10px] uppercase tracking-wider transition-all ${
                              active
                                ? "border-crimson bg-crimson/20 text-chalk"
                                : "border-white/10 bg-obsidian text-zinc-400 hover:border-crimson hover:text-chalk"
                            }`}
                          >
                            <span>{item}</span>
                          </motion.button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
                    <motion.button
                      type="submit"
                      whileTap={{ scale: 0.97 }}
                      className="fluid-surface fluid-chalk flex items-center justify-center gap-2 rounded-full bg-crimson py-3.5 px-5 font-mono text-[11px] font-bold uppercase tracking-[0.15em] text-chalk transition-colors"
                    >
                      <span>Generate Trial Pass</span>
                    </motion.button>

                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.97 }}
                      onClick={handleWhatsApp}
                      className="fluid-surface fluid-crimson flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 py-3.5 px-5 font-mono text-[11px] font-semibold uppercase tracking-[0.15em] text-chalk hover:border-crimson transition-colors"
                    >
                      <MessageCircle className="h-4 w-4 text-emerald-400" />
                      <span>WhatsApp Desk</span>
                    </motion.button>
                  </div>
                </form>
              </>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="py-3"
              >
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                  <CheckCircle2 className="h-6 w-6" />
                </div>
                <h3 className="mt-4 font-display text-3xl font-extrabold uppercase text-chalk">
                  Pass Ready, {name}!
                </h3>
                <p className="mt-2 text-sm text-zinc-400">
                  Show this pass at our Chitaipur reception desk for your complimentary floor tour & coached session.
                </p>

                <div className="mt-5 rounded-2xl border border-white/10 bg-obsidian p-4 space-y-2.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-mono text-zinc-400 uppercase">Program</span>
                    <span className="font-semibold text-chalk">{selectedProgram}</span>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-mono text-zinc-400 uppercase">Time Slot</span>
                    <span className="font-semibold text-crimson-bright">{slot}</span>
                  </div>
                  <div className="flex items-start gap-2 pt-2 border-t border-white/10 text-xs text-zinc-400">
                    <MapPin className="h-4 w-4 text-crimson shrink-0 mt-0.5" />
                    <span>{GYM_INFO.address}</span>
                  </div>
                </div>

                <div className="mt-5 grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={handleWhatsApp}
                    className="fluid-surface fluid-chalk flex items-center justify-center gap-2 rounded-full bg-emerald-600 py-3 font-mono text-[11px] font-bold uppercase tracking-wider text-white"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Send to WhatsApp</span>
                  </button>
                  <a
                    href={`tel:${GYM_INFO.phones[0].replace(/\s+/g, "")}`}
                    className="fluid-surface fluid-crimson flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 py-3 font-mono text-[11px] uppercase tracking-wider text-chalk"
                  >
                    <PhoneCall className="h-4 w-4 text-crimson" />
                    <span>Call Reception</span>
                  </a>
                </div>
              </motion.div>
            )}

            <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-3.5 font-mono text-[10px] text-zinc-400">
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3 w-3 text-crimson" />
                {GYM_INFO.shortHours}
              </span>
              <span>4.6 ★ (101 Reviews)</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
