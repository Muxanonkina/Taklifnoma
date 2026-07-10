export function WaxSeal() {
  return (
    <svg viewBox="0 0 220 220" className="h-full w-full drop-shadow-[0_10px_20px_rgba(0,0,0,0.18)]" aria-label="Wax seal button">
      <defs>
        <linearGradient id="seal-gold" x1="20%" y1="20%" x2="80%" y2="80%">
          <stop offset="0%" stopColor="#fdf3bf" />
          <stop offset="45%" stopColor="#e9c96c" />
          <stop offset="100%" stopColor="#b6781a" />
        </linearGradient>
        <filter id="seal-shadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="6" stdDeviation="8" floodColor="#7a4a0f" floodOpacity="0.28" />
        </filter>
      </defs>

      <circle cx="110" cy="110" r="96" fill="url(#seal-gold)" filter="url(#seal-shadow)" />
      <circle cx="110" cy="110" r="92" fill="none" stroke="#fff5c4" strokeWidth="2" strokeOpacity="0.8" />
      <circle cx="110" cy="110" r="74" fill="none" stroke="#fff5c4" strokeWidth="2" strokeOpacity="0.7" />
      <circle cx="110" cy="110" r="60" fill="none" stroke="#b6781a" strokeWidth="2" strokeOpacity="0.4" />
      <path d="M54 72 C76 48, 144 48, 166 72" fill="none" stroke="#fff7d8" strokeWidth="2" strokeLinecap="round" opacity="0.8" />
      <path d="M58 148 C82 172, 138 172, 162 148" fill="none" stroke="#fff7d8" strokeWidth="2" strokeLinecap="round" opacity="0.8" />
      <path d="M70 84 C90 68, 130 68, 150 84" fill="none" stroke="#9b5d0e" strokeWidth="1.2" strokeLinecap="round" opacity="0.28" />
      <path d="M70 136 C90 152, 130 152, 150 136" fill="none" stroke="#9b5d0e" strokeWidth="1.2" strokeLinecap="round" opacity="0.28" />
      <text x="110" y="104" textAnchor="middle" fontSize="22" fontWeight="700" letterSpacing="5" fill="#274a83" fontFamily="Georgia, 'Times New Roman', serif">
        OCHISH
      </text>
      <text x="110" y="132" textAnchor="middle" fontSize="10" letterSpacing="2.5" fill="#264074" fontFamily="Georgia, 'Times New Roman', serif">
        WEDDING
      </text>
    </svg>
  );
}
