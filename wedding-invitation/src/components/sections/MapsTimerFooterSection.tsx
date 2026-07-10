"use client";

import { CountdownTimer } from "@/components/shared/CountdownTimer";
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

export function MapsTimerFooterSection() {
  const locale = "uz";
  const content = locales[locale as keyof typeof locales];

  return (
    <section className="bg-white px-4 py-16 text-[#1f3b6d] sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-5xl flex-col gap-10 rounded-[2rem] border border-[#d8b86c]/50 bg-[#f8f3e8]/90 p-8 shadow-[0_10px_40px_rgba(50,96,175,0.08)] md:p-12">
        <div className="w-full max-w-2xl text-center">
          <Calendar
            month="Aprel, 2026"
            weekDays={["DU", "SE", "CHOR", "PAY", "JU", "SHA", "YA"]}
            days={aprilDays}
            highlightDay={5}
            variant="partial"
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <a
            className="inline-flex items-center justify-center rounded-[1.5rem] border border-[#3260af] bg-white px-6 py-4 text-sm font-semibold text-[#3260af] transition hover:bg-[#3260af]/5"
            href={eventData.mapLinks.yandex}
            target="_blank"
            rel="noreferrer"
          >
            Yandex xaritasi
          </a>
          <a
            className="inline-flex items-center justify-center rounded-[1.5rem] border border-[#3260af] bg-white px-6 py-4 text-sm font-semibold text-[#3260af] transition hover:bg-[#3260af]/5"
            href={eventData.mapLinks.google}
            target="_blank"
            rel="noreferrer"
          >
            Google Maps
          </a>
        </div>

        <div className="text-center">
          <p className="mb-4 text-3xl font-semibold text-[#3260af]">Har lahzani sanayapmiz</p>
          <CountdownTimer />
          <p className="mt-6 text-sm leading-7 text-[#35517f]">Sizni intiqlik bilan kutamiz.</p>
        </div>
      </div>
    </section>
  );
}
