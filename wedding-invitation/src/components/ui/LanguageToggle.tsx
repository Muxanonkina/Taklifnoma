"use client";

import { useAppStore } from "@/lib/store/useAppStore";

const options = [
  { key: "ru", label: "RU" },
  { key: "uz", label: "UZ" },
] as const;

type LocaleKey = "ru" | "uz";

export function LanguageToggle() {
  const locale = useAppStore((state) => state.locale);
  const setLocale = useAppStore((state) => state.setLocale);

  return (
    <div className="inline-flex overflow-hidden rounded-full border border-[#f4e5b2] bg-white/90 shadow-sm">
      {options.map((option) => {
        const active = locale === option.key;
        return (
          <button
            key={option.key}
            type="button"
            onClick={() => setLocale(option.key as LocaleKey)}
            className={`px-4 py-2 text-sm font-semibold transition ${
              active
                ? "bg-[#f4e5b2] text-[#1f3b6d]"
                : "text-[#3260af] hover:bg-[#f4e5b2]/20"
            }`}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
