"use client";

import { BuildingSketch } from "@/components/shared/BuildingSketch";
import { Calendar } from "@/components/shared/Calendar";
import { eventData } from "@/content/event";
import { locales } from "@/content/locales";

const aprilDays = [
  null,
  null,
  1,
  2,
  3,
  4,
  5,
  6,
  7,
  8,
  9,
  10,
  11,
  12,
  13,
  14,
  15,
  16,
  17,
  18,
  19,
  20,
  21,
  22,
  23,
  24,
  25,
  26,
  27,
  28,
  29,
  30,
];

export function CalendarVenueSection() {
  const locale = "uz";
  const content = locales[locale as keyof typeof locales];

  return (
    <section id="calendar-venue-section" className="bg-[#f8f3e8] px-4 py-16 text-[#1f3b6d] sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-10 rounded-[2rem] border border-[#d8b86c]/50 bg-white/80 p-8 shadow-[0_10px_40px_rgba(50,96,175,0.08)] md:p-12">
        <div className="w-full max-w-2xl text-center">
          <p className="mb-3 text-sm uppercase tracking-[0.35em] text-[#b58b2a]">Aprel, 2026</p>
          <Calendar
            month="Aprel, 2026"
            weekDays={["DU", "SE", "CHOR", "PAY", "JU", "SHA", "YA"]}
            days={aprilDays}
            highlightDay={5}
            variant="full"
          />
        </div>

        <BuildingSketch />

        <div className="w-full max-w-2xl text-center">
          <p className="mb-2 text-sm uppercase tracking-[0.35em] text-[#b58b2a]">To'y manzili</p>
          <p className="text-3xl font-semibold text-[#3260af]">{eventData.venue}</p>
          <p className="mt-2 text-sm leading-7 text-[#35517f]">{eventData.address}</p>
          <p className="mt-1 text-sm leading-7 text-[#35517f]">Mo'ljal: Qarshi-Beshkent yo'li, TATU Qarshi filiali.</p>
        </div>
      </div>
    </section>
  );
}
