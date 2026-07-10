"use client";

import { motion } from "framer-motion";
import { WaxSeal } from "@/components/shared/WaxSeal";
import { eventData } from "@/content/event";
import { useAppStore } from "@/lib/store/useAppStore";
import { useLocale } from "@/lib/hooks/useLocale";

export function CoverSection() {
  const content = useLocale();
  const setMusic = useAppStore((state) => state.setMusic);

  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#3260af] px-4 py-16 text-white sm:px-6 lg:px-8">
      <div className="absolute inset-0 opacity-20">
        <div className="absolute left-[-10%] top-10 h-56 w-56 rotate-12 rounded-full border border-[#f4e5b2]" />
        <div className="absolute bottom-[-5%] right-[-8%] h-72 w-72 rotate-[-20deg] rounded-full border border-[#f4e5b2]" />
      </div>

      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.7 }}
        className="relative z-10 w-full max-w-5xl rounded-[2rem] border border-white/20 bg-white/10 p-6 shadow-2xl backdrop-blur md:p-10"
      >
        <div className="flex flex-col items-center gap-8 text-center md:flex-row md:justify-between md:text-left">
          <div className="max-w-xl">
            <p className="mb-4 text-sm uppercase tracking-[0.4em] text-[#f4e5b2]">
              Wedding invitation
            </p>
            <h1 className="mb-4 text-4xl font-semibold sm:text-5xl">{eventData.groom} &amp; {eventData.bride}</h1>
            <p className="text-lg leading-8 text-blue-100">{content.coverTitle}</p>
          </div>

          <motion.button
            type="button"
            onClick={() => setMusic(true)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center justify-center"
          >
            <WaxSeal />
          </motion.button>
        </div>

        <div className="mt-8 border-t border-[#f4e5b2]/30 pt-6 text-center text-sm uppercase tracking-[0.3em] text-[#f8eecf]">
          <p>{content.coverSignature}</p>
        </div>
      </motion.div>
    </section>
  );
}
