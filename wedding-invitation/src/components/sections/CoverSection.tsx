"use client";

import { motion } from "framer-motion";
import { WaxSeal } from "@/components/shared/WaxSeal";
import { useAppStore } from "@/lib/store/useAppStore";
import { useLocale } from "@/lib/hooks/useLocale";

export function CoverSection() {
  const content = useLocale();
  const setMusic = useAppStore((state) => state.setMusic);

  const handleOpenInfo = () => {
    setTimeout(() => setMusic(true), 5000);
    const target = document.getElementById("calendar-venue-section");
    target?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section className="relative min-h-screen overflow-hidden bg-[#3260af] px-6 py-8 text-white sm:px-8 lg:px-12">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.08),transparent_30%),radial-gradient(circle_at_bottom,_rgba(255,255,255,0.06),transparent_20%)]" />
      <div className="pointer-events-none absolute inset-0 z-0">
        <svg viewBox="0 0 1000 1000" className="h-full w-full opacity-90">
          <path d="M80 110 L330 300" stroke="#f4e5b2" strokeWidth="3" strokeLinecap="round" />
          <path d="M920 110 L680 300" stroke="#f4e5b2" strokeWidth="3" strokeLinecap="round" />
          <path d="M330 700 L80 890" stroke="#f4e5b2" strokeWidth="3" strokeLinecap="round" />
          <path d="M680 700 L920 890" stroke="#f4e5b2" strokeWidth="3" strokeLinecap="round" />
        </svg>
      </div>

      <div className="relative z-10 mx-auto flex h-full max-w-5xl flex-col items-center justify-between text-center">
        <div className="mt-4 max-w-2xl">
          <p className="mb-4 text-sm uppercase tracking-[0.45em] text-[#f4e5b2]/90">{content.coverTopLabel ?? ""}</p>
          <p className="text-base uppercase tracking-[0.55em] text-[#f4e5b2] sm:text-lg">SIZ</p>
          <h1 className="mx-auto my-6 max-w-xs text-5xl font-semibold leading-tight tracking-[0.07em] text-white sm:text-7xl">
            TO&apos;YIMIZGA
          </h1>
          <p className="text-3xl italic leading-tight text-white/90 sm:text-4xl">taklif etilgansiz</p>
        </div>

        <motion.button
          type="button"
          onClick={handleOpenInfo}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
          className="relative z-20 flex h-44 w-44 items-center justify-center rounded-full border-4 border-[#f4e5b2] bg-gradient-to-br from-[#f9e8b9] via-[#edd38c] to-[#c58e2d] shadow-[0_35px_80px_rgba(0,0,0,0.18)] focus:outline-none focus:ring-4 focus:ring-[#f4e5b2]/40"
        >
          <WaxSeal />
        </motion.button>

        <div className="mb-4 max-w-xl text-center">
          <p className="text-sm uppercase tracking-[0.45em] text-[#f4e5b2]/80">{content.coverBottomLead ?? ""}</p>
          <p className="mt-3 text-lg font-semibold uppercase tracking-[0.24em] text-white">{content.coverSignature}</p>
        </div>
      </div>
    </section>
  );
}
