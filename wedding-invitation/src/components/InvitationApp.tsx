"use client";

import { useEffect } from "react";
import { CalendarVenueSection } from "@/components/sections/CalendarVenueSection";
import { CoverSection } from "@/components/sections/CoverSection";
import { InvitationTextSection } from "@/components/sections/InvitationTextSection";
import { MapsTimerFooterSection } from "@/components/sections/MapsTimerFooterSection";
import { NameBadgeSection } from "@/components/sections/NameBadgeSection";
import { LanguageToggle } from "@/components/ui/LanguageToggle";
import { MusicToggle } from "@/components/ui/MusicToggle";
import { useAudio } from "@/lib/hooks/useAudio";
import { useAppStore } from "@/lib/store/useAppStore";

export function InvitationApp() {
  const { isPlaying, play, pause } = useAudio("/audio/background-music.mp3");
  const musicEnabled = useAppStore((state) => state.isMusicPlaying);
  const setMusicState = useAppStore((state) => state.setMusic);

  useEffect(() => {
    if (musicEnabled) {
      play();
    } else {
      pause();
    }
  }, [musicEnabled, play, pause]);

  useEffect(() => {
    if (isPlaying !== musicEnabled) {
      setMusicState(isPlaying);
    }
  }, [isPlaying, musicEnabled, setMusicState]);

  return (
    <div className="relative overflow-hidden bg-[radial-gradient(circle_at_top,_rgba(50,96,175,0.08),transparent_35%),linear-gradient(180deg,#f8f3e8_0%,#ffffff_100%)]">
      <div className="absolute inset-x-0 top-0 z-20 mx-auto mt-4 flex max-w-7xl items-center justify-between px-4 sm:px-6">
        <MusicToggle />
        <LanguageToggle />
      </div>

      <main className="relative z-10">
        <CoverSection />
        <NameBadgeSection />
        <InvitationTextSection />
        <CalendarVenueSection />
        <MapsTimerFooterSection />
      </main>
    </div>
  );
}
