"use client";

import { useCountdown } from "@/lib/hooks/useCountdown";
import { eventData } from "@/content/event";

export function CountdownTimer() {
  const targetDate = new Date(`${eventData.date.split(".").reverse().join("-")}T${eventData.time}:00`);
  const { days, hours, minutes, seconds } = useCountdown(targetDate);

  return (
    <div className="grid gap-4 rounded-[2rem] border border-[#3260af]/20 bg-white/80 p-6 text-center shadow-sm md:grid-cols-4">
      {[
        { label: "Kun", value: days },
        { label: "Soat", value: hours },
        { label: "Daqiqa", value: minutes },
        { label: "Soniya", value: seconds },
      ].map((item) => (
        <div key={item.label}>
          <p className="text-4xl font-semibold text-[#d8b86c]">{String(item.value).padStart(2, "0")}</p>
          <p className="mt-2 text-sm uppercase tracking-[0.28em] text-[#3260af]">{item.label}</p>
        </div>
      ))}
    </div>
  );
}
