// Original cartoon characters for EverHues Henna (hand-drawn SVG).

const Eyes = ({ x1, x2, y, r = 6 }) => (
  <g>
    <circle cx={x1} cy={y} r={r} fill="#2b1810" />
    <circle cx={x2} cy={y} r={r} fill="#2b1810" />
    <circle cx={x1 + 2} cy={y - 2} r={r / 3} fill="#fff" />
    <circle cx={x2 + 2} cy={y - 2} r={r / 3} fill="#fff" />
  </g>
);

const Cheeks = ({ x1, x2, y }) => (
  <g fill="#ff8a8a" opacity="0.55">
    <ellipse cx={x1} cy={y} rx="7" ry="4" />
    <ellipse cx={x2} cy={y} rx="7" ry="4" />
  </g>
);

// Mehndi Mo — the henna cone
export const Cone = () => (
  <svg viewBox="0 0 200 220" role="img" aria-label="Mehndi Mo, the henna cone">
    <path d="M100 196c-14 10-30 6-30-6s18-12 18 0" fill="none" stroke="#7a2e1d" strokeWidth="5" strokeLinecap="round" />
    <path d="M58 52h84l-38 132c-1 5-7 5-8 0z" fill="#8b3a1f" />
    <path d="M58 52h84l-6 22H64z" fill="#f6c453" />
    <path d="M70 100c10 6 20-6 30 0s20-6 30 0" fill="none" stroke="#c46a3c" strokeWidth="3" strokeLinecap="round" />
    <path d="M76 40c8-22 40-22 48 0z" fill="#f6c453" />
    <circle cx="100" cy="24" r="7" fill="#e25b45" />
    <Eyes x1={86} x2={114} y={84} r={7} />
    <Cheeks x1={76} x2={124} y={96} />
    <path d="M90 104q10 10 20 0" fill="none" stroke="#2b1810" strokeWidth="4" strokeLinecap="round" />
    <path d="M60 80c-16-4-24 6-28 16" fill="none" stroke="#8b3a1f" strokeWidth="7" strokeLinecap="round" />
    <path d="M140 80c16-6 22-20 22-30" fill="none" stroke="#8b3a1f" strokeWidth="7" strokeLinecap="round" />
    <circle cx="162" cy="46" r="7" fill="#8b3a1f" />
    <circle cx="30" cy="100" r="7" fill="#8b3a1f" />
  </svg>
);

// Haathi — the baby elephant with henna ears
export const Elephant = () => (
  <svg viewBox="0 0 200 200" role="img" aria-label="Haathi, the baby elephant">
    <ellipse cx="112" cy="138" rx="56" ry="40" fill="#9aa7b8" />
    <rect x="72" y="150" width="20" height="36" rx="9" fill="#8794a6" />
    <rect x="128" y="150" width="20" height="36" rx="9" fill="#8794a6" />
    <path d="M166 128c14 0 14 20 4 22" fill="none" stroke="#8794a6" strokeWidth="5" strokeLinecap="round" />
    <ellipse cx="38" cy="84" rx="30" ry="36" fill="#b3bfcd" />
    <g fill="none" stroke="#8b3a1f" strokeWidth="2.5" strokeLinecap="round">
      <circle cx="38" cy="84" r="9" />
      <path d="M38 62c5 6 5 8 0 12-5-4-5-6 0-12zM38 106c5-6 5-8 0-12-5 4-5 6 0 12z" />
      <circle cx="22" cy="84" r="2.5" fill="#8b3a1f" />
      <circle cx="54" cy="84" r="2.5" fill="#8b3a1f" />
    </g>
    <circle cx="88" cy="88" r="44" fill="#a9b5c4" />
    <path d="M70 110c-6 22-24 30-34 22" fill="none" stroke="#a9b5c4" strokeWidth="16" strokeLinecap="round" />
    <path d="M60 52h56l-6 -14H66z" fill="#e25b45" />
    <circle cx="88" cy="36" r="6" fill="#f6c453" />
    <Eyes x1={76} x2={104} y={84} />
    <Cheeks x1={66} x2={114} y={98} />
    <path d="M84 104q6 5 12 0" fill="none" stroke="#2b1810" strokeWidth="3" strokeLinecap="round" />
  </svg>
);

// Mayil — the peacock
export const Peacock = () => {
  const feathers = Array.from({ length: 9 }, (_, i) => -80 + i * 20);
  return (
    <svg viewBox="0 0 200 200" role="img" aria-label="Mayil, the peacock">
      <g transform="translate(100 150)">
        {feathers.map((a) => (
          <g key={a} transform={`rotate(${a})`}>
            <path d="M0 0L-12 -92Q0 -112 12 -92Z" fill="#2f7d6d" />
            <ellipse cx="0" cy="-92" rx="11" ry="13" fill="#1f6f8b" />
            <ellipse cx="0" cy="-92" rx="6" ry="8" fill="#f6c453" />
            <circle cx="0" cy="-92" r="3.5" fill="#2b1810" />
          </g>
        ))}
      </g>
      <path d="M100 186c-26 0-30-30-18-56 8-18 6-40 18-40s10 22 18 40c12 26 8 56-18 56z" fill="#1d5fa8" />
      <circle cx="100" cy="86" r="22" fill="#1d5fa8" />
      <g stroke="#1d5fa8" strokeWidth="3">
        <line x1="92" y1="66" x2="86" y2="48" />
        <line x1="100" y1="64" x2="100" y2="44" />
        <line x1="108" y1="66" x2="114" y2="48" />
      </g>
      <g fill="#f6c453">
        <circle cx="86" cy="46" r="4" />
        <circle cx="100" cy="42" r="4" />
        <circle cx="114" cy="46" r="4" />
      </g>
      <Eyes x1={92} x2={108} y={84} r={4.5} />
      <path d="M96 94l4 8 4-8z" fill="#f6a23c" />
      <Cheeks x1={86} x2={114} y={94} />
    </svg>
  );
};

// Captain Swirl — original henna superhero kid
export const Hero = () => (
  <svg viewBox="0 0 200 220" role="img" aria-label="Captain Swirl, the henna hero">
    <path d="M70 100L40 200h120L130 100z" fill="#f29f3d" />
    <rect x="68" y="96" width="64" height="80" rx="24" fill="#2f8f83" />
    <circle cx="100" cy="132" r="17" fill="#f6c453" />
    <path d="M100 122c8 0 10 12 2 14s-8-8-2-8" fill="none" stroke="#7a2e1d" strokeWidth="3.5" strokeLinecap="round" />
    <path d="M132 112c14-10 22-30 22-46" fill="none" stroke="#2f8f83" strokeWidth="14" strokeLinecap="round" />
    <circle cx="154" cy="58" r="12" fill="#f2c29b" />
    <path d="M68 116c-14 10-18 26-16 38" fill="none" stroke="#2f8f83" strokeWidth="14" strokeLinecap="round" />
    <circle cx="52" cy="158" r="11" fill="#f2c29b" />
    <rect x="78" y="168" width="16" height="34" rx="7" fill="#5b3fa0" />
    <rect x="106" y="168" width="16" height="34" rx="7" fill="#5b3fa0" />
    <circle cx="100" cy="62" r="38" fill="#f2c29b" />
    <path d="M62 56c0-30 76-30 76 0-10-10-18-6-22-14-6 8-18 8-24 0-6 8-18 4-30 14z" fill="#3a2416" />
    <path d="M66 62h68c0 14-8 18-18 18-8 0-10-6-16-6s-8 6-16 6c-10 0-18-4-18-18z" fill="#5b3fa0" />
    <ellipse cx="84" cy="68" rx="8" ry="6" fill="#fff" />
    <ellipse cx="116" cy="68" rx="8" ry="6" fill="#fff" />
    <circle cx="85" cy="68" r="4" fill="#2b1810" />
    <circle cx="117" cy="68" r="4" fill="#2b1810" />
    <path d="M88 86q12 10 24 0" fill="none" stroke="#2b1810" strokeWidth="4" strokeLinecap="round" />
  </svg>
);

// High-Five — the happy hennaed hand
export const Hand = () => (
  <svg viewBox="0 0 200 220" role="img" aria-label="High-Five, the happy hand">
    <g fill="#f2c29b" stroke="#d99f75" strokeWidth="3">
      <rect x="58" y="34" width="20" height="74" rx="10" />
      <rect x="82" y="20" width="20" height="86" rx="10" />
      <rect x="106" y="24" width="20" height="82" rx="10" />
      <rect x="130" y="42" width="18" height="66" rx="9" />
      <rect x="28" y="96" width="18" height="56" rx="9" transform="rotate(-38 37 124)" />
      <path d="M52 96h100v58c0 26-22 44-50 44s-50-18-50-44z" />
    </g>
    <g fill="none" stroke="#8b3a1f" strokeWidth="2.5" strokeLinecap="round">
      <circle cx="102" cy="168" r="12" />
      <circle cx="102" cy="168" r="4" fill="#8b3a1f" />
      <path d="M68 40h0M92 28h0M116 32h0M139 50h0" strokeWidth="6" />
      <path d="M62 60h12M86 50h12M110 52h12M133 66h10" />
    </g>
    <Eyes x1={86} x2={118} y={126} />
    <Cheeks x1={74} x2={130} y={140} />
    <path d="M92 142q10 9 20 0" fill="none" stroke="#2b1810" strokeWidth="4" strokeLinecap="round" />
  </svg>
);

// Genda — the marigold
export const Marigold = () => {
  const ring = (n, r, rr, fill) =>
    Array.from({ length: n }, (_, i) => {
      const a = (i / n) * Math.PI * 2;
      return <circle key={i} cx={100 + Math.cos(a) * r} cy={92 + Math.sin(a) * r} r={rr} fill={fill} />;
    });
  return (
    <svg viewBox="0 0 200 210" role="img" aria-label="Genda, the marigold">
      <path d="M100 150c0 20-4 40 0 56" stroke="#3f8f4a" strokeWidth="8" fill="none" strokeLinecap="round" />
      <path d="M100 178c-20-14-38-8-42 2 14 8 30 8 42-2zM102 168c18-16 38-12 42-2-14 10-30 10-42 2z" fill="#4fa35b" />
      {ring(14, 56, 20, '#f08a24')}
      {ring(12, 42, 18, '#f6a23c')}
      {ring(10, 26, 16, '#f6c453')}
      <circle cx="100" cy="92" r="30" fill="#ffd56b" />
      <Eyes x1={89} x2={111} y={88} r={5} />
      <Cheeks x1={80} x2={120} y={100} />
      <path d="M92 102q8 8 16 0" fill="none" stroke="#2b1810" strokeWidth="3.5" strokeLinecap="round" />
    </svg>
  );
};

export const MASCOTS = {
  cone: Cone,
  elephant: Elephant,
  peacock: Peacock,
  hero: Hero,
  hand: Hand,
  marigold: Marigold,
};

export function Mascot({ name, className = '' }) {
  const C = MASCOTS[name] || Cone;
  return (
    <div className={`mascot ${className}`} aria-hidden="false">
      <C />
    </div>
  );
}

// Decorative henna mandala used as background ornament
export function Mandala({ className = '' }) {
  const petals = Array.from({ length: 12 }, (_, i) => i * 30);
  return (
    <svg className={className} viewBox="0 0 200 200" aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
        <circle cx="100" cy="100" r="14" />
        <circle cx="100" cy="100" r="30" strokeDasharray="2 6" />
        {petals.map((a) => (
          <g key={a} transform={`rotate(${a} 100 100)`}>
            <path d="M100 66c10 12 10 20 0 30-10-10-10-18 0-30z" />
            <path d="M100 22c18 18 18 34 0 44-18-10-18-26 0-44z" />
            <circle cx="100" cy="14" r="3" />
          </g>
        ))}
        <circle cx="100" cy="100" r="92" strokeDasharray="1 7" />
      </g>
    </svg>
  );
}
