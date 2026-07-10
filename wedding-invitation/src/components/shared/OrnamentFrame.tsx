import type { ReactNode } from "react";

export function OrnamentFrame({ children }: { children: ReactNode }) {
  return (
    <div className="relative overflow-hidden rounded-[2rem] border border-white/70 bg-[#3260af] p-8 text-white shadow-[0_20px_80px_rgba(50,96,175,0.12)]">
      <div className="absolute inset-x-0 top-0 h-6 bg-gradient-to-b from-[#f4e5b2]/40 to-transparent" />
      <div className="absolute inset-y-0 left-0 w-6 bg-gradient-to-r from-[#f4e5b2]/35 to-transparent" />
      <div className="absolute inset-y-0 right-0 w-6 bg-gradient-to-l from-[#f4e5b2]/35 to-transparent" />
      <div className="relative z-10">{children}</div>
    </div>
  );
}
