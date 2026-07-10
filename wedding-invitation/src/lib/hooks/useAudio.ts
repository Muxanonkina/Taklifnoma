"use client";

import { useEffect, useMemo, useRef, useState } from "react";

export function useAudio(src: string) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    const audio = new Audio(src);
    audio.loop = true;
    audio.volume = 0.75;
    audioRef.current = audio;

    return () => {
      audio.pause();
      audioRef.current = null;
    };
  }, [src]);

  const play = useMemo(
    () => async () => {
      const audio = audioRef.current;
      if (!audio) return;

      try {
        await audio.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
      }
    },
    []
  );

  const pause = useMemo(
    () => () => {
      audioRef.current?.pause();
      setIsPlaying(false);
    },
    []
  );

  return { isPlaying, play, pause };
}
