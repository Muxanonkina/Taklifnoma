import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

type LocaleKey = "ru" | "uz";

interface AppState {
  locale: LocaleKey;
  isMusicPlaying: boolean;
  setLocale: (locale: LocaleKey) => void;
  toggleMusic: () => void;
  setMusic: (value: boolean) => void;
}

const storage =
  typeof window === "undefined"
    ? undefined
    : createJSONStorage(() => window.localStorage);

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      locale: "uz",
      isMusicPlaying: false,
      setLocale: (locale) => set({ locale }),
      toggleMusic: () => set((state) => ({ isMusicPlaying: !state.isMusicPlaying })),
      setMusic: (value) => set({ isMusicPlaying: value }),
    }),
    {
      name: "wedding-invitation-store",
      storage,
    }
  )
);
