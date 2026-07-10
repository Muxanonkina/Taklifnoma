"use client";

import { Music2 } from "lucide-react";
import { useAppStore } from "@/lib/store/useAppStore";

export function MusicToggle() {
  const isPlaying = useAppStore((state) => state.isMusicPlaying);
  const toggleMusic = useAppStore((state) => state.toggleMusic);

  return (
    <button
      type="button"
      onClick={toggleMusic}
      className="inline-flex items-center gap-2 rounded-full border border-[#f4e5b2] bg-white/90 px-4 py-2 text-sm font-medium text-[#1f3b6d] shadow-sm transition hover:bg-[#f4e5b2]/95"
      aria-pressed={isPlaying}
    >
      <Music2 className="h-4 w-4 text-[#3260af]" />
      {isPlaying ? "Musiqa on" : "Musiqa off"}
    </button>
  );
}
