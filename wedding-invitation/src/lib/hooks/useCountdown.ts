"use client";

import { useEffect, useState } from "react";

export interface CountdownData {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function calculateCountdown(target: Date): CountdownData {
  const diff = Math.max(target.getTime() - Date.now(), 0);
  return {
    days: Math.floor(diff / 86_400_000),
    hours: Math.floor((diff / 3_600_000) % 24),
    minutes: Math.floor((diff / 60_000) % 60),
    seconds: Math.floor((diff / 1_000) % 60),
  };
}

export function useCountdown(target: Date) {
  const [timeLeft, setTimeLeft] = useState<CountdownData>(() => calculateCountdown(target));

  useEffect(() => {
    const interval = window.setInterval(() => {
      setTimeLeft(calculateCountdown(target));
    }, 1000);

    return () => window.clearInterval(interval);
  }, [target]);

  return timeLeft;
}
