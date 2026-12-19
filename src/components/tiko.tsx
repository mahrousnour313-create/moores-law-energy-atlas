export type TikoMood = "friendly" | "celebrating" | "happy" | "encouraging";

const moodLabels = {
  friendly: "الروبوت تيكو",
  celebrating: "تيكو فرحانة جدًا",
  happy: "تيكو مبتسمة",
  encouraging: "تيكو بتشجعك تحاولي تاني",
};

export function Tiko({ mood = "friendly", className = "h-40 w-40" }: { mood?: TikoMood; className?: string }) {
  return (
    <svg viewBox="0 0 200 220" className={`mx-auto shrink-0 motion-safe:animate-bounce [animation-duration:2.5s] ${className}`} role="img" aria-label={moodLabels[mood]}>
      <line x1="100" y1="30" x2="100" y2="12" stroke="#e8559a" strokeWidth="5" />
      <circle cx="100" cy="10" r="8" fill="#7fd6e6" />
      <rect x="45" y="28" width="110" height="88" rx="30" fill="#ec6aa8" />
      <rect x="58" y="42" width="84" height="60" rx="22" fill="#fff" />
      {mood === "celebrating" ? (
        <g stroke="#3b2a4a" strokeWidth="4" fill="none" strokeLinecap="round">
          <path d="M73 72 Q83 55 93 72" /><path d="M107 72 Q117 55 127 72" />
        </g>
      ) : (
        <g>
          <circle cx="83" cy="70" r="12" fill="#3b2a4a" /><circle cx="117" cy="70" r="12" fill="#3b2a4a" />
          <circle cx="87" cy="66" r="4" fill="#fff" /><circle cx="121" cy="66" r="4" fill="#fff" />
          {mood === "encouraging" && <path d="M73 52 L91 48 M109 48 L127 52" stroke="#3b2a4a" strokeWidth="3" strokeLinecap="round" />}
        </g>
      )}
      <ellipse cx="68" cy="88" rx="7" ry="4" fill="#f9b6d2" /><ellipse cx="132" cy="88" rx="7" ry="4" fill="#f9b6d2" />
      {mood === "celebrating" ? (
        <path d="M88 84 Q100 105 112 84 Z" fill="#3b2a4a" />
      ) : (
        <path d={mood === "encouraging" ? "M92 92 Q100 85 108 92" : mood === "happy" ? "M88 85 Q100 101 112 85" : "M92 88 Q100 95 108 88"} stroke="#3b2a4a" strokeWidth="3" fill="none" strokeLinecap="round" />
      )}
      <rect x="62" y="120" width="76" height="62" rx="24" fill="#ec6aa8" />
      <circle cx="100" cy="150" r="20" fill="#fff" />
      <path d="M100 160 L89 149 a6.5 6.5 0 0 1 11 -7 a6.5 6.5 0 0 1 11 7 Z" fill="#c2186b" />
      <rect x="36" y="126" width="20" height="44" rx="10" fill="#f08cbc" /><rect x="144" y="126" width="20" height="44" rx="10" fill="#f08cbc" />
      <rect x="72" y="182" width="20" height="28" rx="9" fill="#f08cbc" /><rect x="108" y="182" width="20" height="28" rx="9" fill="#f08cbc" />
    </svg>
  );
}
