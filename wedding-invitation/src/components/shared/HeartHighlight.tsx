export function HeartHighlight({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative inline-flex items-center justify-center rounded-full bg-[#f4e5b2]/20 px-3 py-2 text-center text-[#1f3b6d] shadow-sm">
      <span className="absolute inset-0 -m-2 rounded-full bg-[#f4e5b2]/10 blur-sm" />
      <div className="relative flex items-center gap-2">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="#d8b86c" aria-hidden="true">
          <path d="M12 21s-6-4.35-9-8.35C0 8.85 2.7 5 6.2 5 8.4 5 10 6.5 12 8.2 14 6.5 15.6 5 17.8 5 21.3 5 24 8.85 21 12.65 18 16.65 12 21 12 21z" />
        </svg>
        {children}
      </div>
    </div>
  );
}
