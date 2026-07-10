"use client";

import Link from "next/link";
import { LanguageToggle } from "@/components/ui/LanguageToggle";
import { MusicToggle } from "@/components/ui/MusicToggle";
import { useLocale } from "@/lib/hooks/useLocale";

export default function CoverInfoPage() {
  const content = useLocale();

  return (
    <div className="min-h-screen bg-[#f8f3e8] text-[#1f3b6d]">
      <div className="sticky top-0 z-30 border-b border-[#d8b86c]/20 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6">
          <MusicToggle />
          <LanguageToggle />
        </div>
      </div>

      <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-8 rounded-[2rem] border border-[#3260af]/20 bg-white p-8 shadow-[0_20px_60px_rgba(50,96,175,0.08)]">
          <h1 className="mb-4 text-4xl font-semibold text-[#3260af]">{content.coverInfoTitle ?? "Cover Component Details"}</h1>
          <div className="space-y-4 text-lg leading-8 text-[#35517f]">
            <p>
              Bu bo'limda sahifaning birinchi ekrani — qopqoq komponenti haqida qo'shimcha
              ma'lumot beriladi. Interaktiv dizayn to'liq https://github.com/telegram akoida
              taklif qilingan kontekstga mos keladi.
            </p>
            <p>
              Qopqoq fonini to'yingan royal blue #3260AF rangda saqlab, old tomonda oltin-bejli
              to'rt diagonalli chiziq bilan X shaklini hosil qilish kerak. Markazda qora yara
              va oltin detallarga ega "OCHISH" yozuvi bilan bo'g'lamchaga o'xshash lak muhr
              paydo bo'ladi.
            </p>
            <p>
              Bu tugmani bosish sahifadagi ikkinchi ekran yoki qo'shimcha ma'lumotga yo'naltirishi kerak.
              Dizayn ovoz tugmasi va til almashgich bilan birgalikda yuqori qismda saqlanishi kerak.
            </p>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-[1.2fr_0.8fr]">
          <div className="rounded-[2rem] border border-[#d8b86c]/30 bg-[#ffffff] p-6 shadow-sm">
            <h2 className="mb-3 text-2xl font-semibold text-[#3260af]">Screendesign xususiyatlari</h2>
            <ul className="list-inside list-disc space-y-2 text-[#35517f]">
              <li>Pastga suring qo‘llanmasi hamda til va musiqa boshqaruvi</li>
              <li>Qopqoq markazida oltin muhr tugmasi</li>
              <li>To'liq ekranni egallovchi mobil-first layout</li>
              <li>Royal blue va oppoq krem palitrasini saqlash</li>
            </ul>
          </div>

          <div className="rounded-[2rem] border border-[#3260af]/20 bg-[#3260af]/5 p-6 text-[#1f3b6d] shadow-sm">
            <h2 className="mb-3 text-2xl font-semibold text-[#3260af]">Keyingi qadam</h2>
            <p className="text-[#35517f]">
              Tugma bosilganda sahifa boshqacha interaktiv kontentga olib borishi kerak, bu
              loyiha dokumentida keltirilgan barcha vizual talablarni batafsil ochib beradi.
            </p>
            <div className="mt-6">
              <Link
                href="/"
                className="inline-flex items-center justify-center rounded-full bg-[#3260af] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#274f8f]"
              >
                Asosiy sahifaga qaytish
              </Link>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
