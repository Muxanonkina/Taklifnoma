"use client";

import { eventData } from "@/content/event";
import { useLocale } from "@/lib/hooks/useLocale";

export function NameBadgeSection() {
  const content = useLocale();
  const [day, month, year] = eventData.date.split(".");

  return (
    <section className="bg-[#f8f3e8] px-4 py-16 text-[#1f3b6d] sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-5xl flex-col items-center rounded-[2rem] border border-[#d8b86c]/50 bg-white/80 p-8 shadow-[0_10px_40px_rgba(50,96,175,0.08)] md:p-12">
        <div className="mb-8 w-full max-w-2xl rounded-[1.5rem] border border-[#3260af]/20 bg-[#3260af] px-6 py-8 text-center text-white">
          <p className="mb-3 text-sm uppercase tracking-[0.35em] text-[#f4e5b2]">
            {content.introTitle}
          </p>
          <h2 className="mb-3 text-3xl font-semibold sm:text-4xl">
            {eventData.groom} & {eventData.bride}
          </h2>
          <div className="mt-6 flex items-center justify-center gap-3 text-2xl font-semibold tracking-[0.2em] text-[#f4e5b2] sm:text-3xl">
            <span>{day}</span>
            <span className="text-xl text-white">•</span>
            <span>{month}</span>
            <span className="text-xl text-white">•</span>
            <span>{year}</span>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {content.introText.map((paragraph) => (
            <p key={paragraph} className="text-lg leading-8 text-[#35517f]">
              {paragraph}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
