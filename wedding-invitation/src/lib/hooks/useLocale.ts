import { locales } from "@/content/locales";
import { useAppStore } from "@/lib/store/useAppStore";

export type LocaleKey = keyof typeof locales;

export function useLocale() {
  const locale = useAppStore((state) => state.locale);
  return locales[locale as LocaleKey];
}
