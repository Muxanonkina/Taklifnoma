import { ArrowDown } from "lucide-react";

export function ScrollHint() {
  return (
    <div className="mt-10 flex flex-col items-center gap-2 text-center text-sm uppercase tracking-[0.45em] text-[#3260af]/80">
      <span>PASTGA SURING</span>
      <ArrowDown className="h-5 w-5 text-[#3260af]" />
    </div>
  );
}
