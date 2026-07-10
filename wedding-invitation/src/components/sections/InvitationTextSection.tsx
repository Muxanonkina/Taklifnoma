"use client";

import { eventData } from "@/content/event";
import { useLocale } from "@/lib/hooks/useLocale";

export function InvitationTextSection() {
  const content = useLocale();

  return (
    <section className="bg-white px-4 py-16 text-[#1f3b6d] sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-5xl flex-col gap-8 rounded-[2rem] border border-[#d8b86c]/40 bg-[#fdf8ee] p-8 shadow-sm md:p-12">
        <div className="max-w-3xl">
          <p className="mb-3 text-sm uppercase tracking-[0.35em] text-[#b58b2a]">
            {content.venueTitle}
          </p>
          <h3 className="text-3xl font-semibold sm:text-4xl">{eventData.venue}</h3>
        </div>

        <div className="grid gap-6 md:grid-cols-[1.2fr_0.8fr]">
          <p className="text-lg leading-8 text-[#35517f]">{content.venueText}</p>
          <div className="rounded-[1.25rem] border border-[#3260af]/20 bg-white p-6 shadow-sm">
            <p className="text-sm uppercase tracking-[0.3em] text-[#b58b2a]">Дата</p>
            <p className="mt-2 text-2xl font-semibold">{eventData.date}</p>
            <p className="mt-4 text-sm uppercase tracking-[0.25em] text-[#3260af]">{eventData.time}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
