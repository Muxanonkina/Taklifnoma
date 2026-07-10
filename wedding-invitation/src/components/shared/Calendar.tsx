import { HeartHighlight } from "@/components/shared/HeartHighlight";

type CalendarVariant = "partial" | "full";

interface CalendarProps {
  month: string;
  weekDays: string[];
  days: (number | null)[];
  highlightDay: number;
  variant: CalendarVariant;
}

export function Calendar({ month, weekDays, days, highlightDay, variant }: CalendarProps) {
  const visibleDays = variant === "partial" ? days.slice(0, 11) : days;

  return (
    <div className="rounded-[2rem] border border-[#3260af]/15 bg-white/80 p-6 shadow-sm">
      <div className="text-center text-2xl font-semibold text-[#3260af]">{month}</div>
      <div className="mt-4 grid grid-cols-7 gap-2 text-center text-xs uppercase tracking-[0.3em] text-[#35517f]">
        {weekDays.map((weekday) => (
          <span key={weekday}>{weekday}</span>
        ))}
      </div>
      <div className="mt-4 grid grid-cols-7 gap-2 text-center text-lg font-semibold text-[#23417a]">
        {visibleDays.map((day, index) =>
          day === null ? (
            <span key={`empty-${index}`}>&nbsp;</span>
          ) : day === highlightDay ? (
            <HeartHighlight key={day}>{day}</HeartHighlight>
          ) : (
            <span key={day}>{day}</span>
          )
        )}
      </div>
    </div>
  );
}
