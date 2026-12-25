import type { JurorId, SaturnMood } from '../game/types';

/** Rotating SVG Orbital Court Seal used on the Title Screen. */
export function OrbitalCourtSeal() {
  return (
    <div className="relative w-44 h-44 sm:w-52 sm:h-52 mx-auto select-none">
      {/* Outer rotating calibration ring */}
      <svg
        viewBox="0 0 220 220"
        className="absolute inset-0 w-full h-full animate-spin-slow"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="sealRingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00F0FF" stopOpacity="0.9" />
            <stop offset="50%" stopColor="#FFD166" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#FF9F1C" stopOpacity="0.9" />
          </linearGradient>
        </defs>
        <circle
          cx="110"
          cy="110"
          r="98"
          fill="none"
          stroke="url(#sealRingGrad)"
          strokeWidth="1.5"
          strokeDasharray="10 8"
          opacity="0.7"
        />
        <circle
          cx="110"
          cy="110"
          r="84"
          fill="none"
          stroke="rgba(255,255,255,0.16)"
          strokeWidth="1"
        />
        {/* Cardinal ticks */}
        {[0, 90, 180, 270].map((angle) => (
          <line
            key={angle}
            x1="110"
            y1="8"
            x2="110"
            y2="19"
            stroke="#00F0FF"
            strokeWidth="2.5"
            strokeLinecap="round"
            transform={`rotate(${angle} 110 110)`}
          />
        ))}
      </svg>

      {/* Inner static emblem with ringed planet & scales */}
      <svg
        viewBox="0 0 220 220"
        className="relative z-10 w-full h-full"
        role="img"
        aria-label="Galactic Supreme Court orbital seal"
      >
        <defs>
          <radialGradient id="sealHalo" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#00F0FF" stopOpacity="0.22" />
            <stop offset="70%" stopColor="#00F0FF" stopOpacity="0.04" />
            <stop offset="100%" stopColor="#00F0FF" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="sealGlobe" cx="38%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#38BDF8" />
            <stop offset="55%" stopColor="#0C4A6E" />
            <stop offset="100%" stopColor="#07182B" />
          </radialGradient>
        </defs>
        <circle cx="110" cy="110" r="88" fill="url(#sealHalo)" />
        {/* Back ring */}
        <ellipse
          cx="110"
          cy="112"
          rx="76"
          ry="21"
          fill="none"
          stroke="#FFD166"
          strokeWidth="5"
          opacity="0.45"
          transform="rotate(-16 110 112)"
        />
        {/* Planet core */}
        <circle cx="110" cy="110" r="36" fill="url(#sealGlobe)" stroke="#00F0FF" strokeWidth="1.5" />
        {/* Stylized latitude lines */}
        <path
          d="M80 98 Q110 110 140 98 M76 114 Q110 124 144 114"
          fill="none"
          stroke="rgba(255,255,255,0.25)"
          strokeWidth="1.4"
        />
        {/* Front ring */}
        <path
          d="M36 122 A76 21 -16 0 0 184 98"
          fill="none"
          stroke="#FFD166"
          strokeWidth="5"
          strokeLinecap="round"
        />
        {/* Scales crest above planet */}
        <path
          d="M110 46 L110 66 M90 54 L130 54 M90 54 L84 65 M90 54 L96 65 M130 54 L124 65 M130 54 L136 65"
          stroke="#FFD166"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        <path d="M82 65 Q90 71 98 65 M122 65 Q130 71 138 65" stroke="#FFD166" strokeWidth="2" fill="none" />
        {/* Tiny gavel dot */}
        <circle cx="110" cy="45" r="3" fill="#00F0FF" />
      </svg>
    </div>
  );
}

interface SaturnProps {
  mood: SaturnMood;
  speaking: boolean;
}

/**
 * Counselor Saturn (Prosecutor) — Aristocratic ringed planet with
 * glowing cyan bowtie, monocle, mood eyebrows, and pulsing talking mouth.
 */
export function SaturnCharacter({ mood, speaking }: SaturnProps) {
  const isAngry = mood === 'angry';
  const isShocked = mood === 'shocked';
  const isImpressed = mood === 'impressed';

  return (
    <div className="relative flex flex-col items-center select-none animate-float-slow">
      <div className="w-56 sm:w-64">
        <svg
          viewBox="0 0 260 190"
          className="w-full h-auto overflow-visible"
          role="img"
          aria-label={`Counselor Saturn looking ${mood}`}
        >
          <defs>
            <radialGradient id="saturnAura" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor={isAngry ? '#FF2A54' : isShocked ? '#00F0FF' : '#FF9F1C'} stopOpacity="0.28" />
              <stop offset="100%" stopColor="#070913" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="saturnBody" cx="38%" cy="32%" r="70%">
              <stop offset="0%" stopColor={isAngry ? '#FFB36B' : '#FDE68A'} />
              <stop offset="55%" stopColor={isAngry ? '#EA580C' : '#D99B3B'} />
              <stop offset="100%" stopColor={isAngry ? '#7C2D12' : '#784A16'} />
            </radialGradient>
            <linearGradient id="saturnRing" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#FDE68A" stopOpacity="0.25" />
              <stop offset="28%" stopColor="#FCD34D" stopOpacity="0.92" />
              <stop offset="52%" stopColor="#FEF3C7" stopOpacity="0.95" />
              <stop offset="76%" stopColor="#F59E0B" stopOpacity="0.88" />
              <stop offset="100%" stopColor="#FDE68A" stopOpacity="0.22" />
            </linearGradient>
            <clipPath id="saturnClip">
              <circle cx="130" cy="92" r="54" />
            </clipPath>
          </defs>

          {/* Soft glow aura (no expensive CSS filter) */}
          <ellipse cx="130" cy="94" rx="115" ry="72" fill="url(#saturnAura)" />

          {/* Back ring ellipse */}
          <g transform="rotate(-14 130 96)">
            <ellipse
              cx="130"
              cy="96"
              rx="112"
              ry="26"
              fill="none"
              stroke="url(#saturnRing)"
              strokeWidth="12"
              opacity="0.55"
            />
            <ellipse
              cx="130"
              cy="96"
              rx="92"
              ry="19"
              fill="none"
              stroke="#FEF3C7"
              strokeWidth="3"
              opacity="0.35"
            />
          </g>

          {/* Planet Sphere */}
          <circle cx="130" cy="92" r="54" fill="url(#saturnBody)" />

          {/* Atmospheric bands clipped to sphere */}
          <g clipPath="url(#saturnClip)" opacity="0.38">
            <rect x="70" y="54" width="120" height="8" rx="4" fill="#FEF3C7" />
            <rect x="70" y="72" width="120" height="10" rx="4" fill="#92400E" />
            <rect x="70" y="96" width="120" height="9" rx="4" fill="#FDE68A" />
            <rect x="70" y="118" width="120" height="11" rx="4" fill="#78350F" />
          </g>

          {/* Slight crimson flush overlay when angry */}
          <circle
            cx="130"
            cy="92"
            r="54"
            fill="#FF2A54"
            opacity={isAngry ? 0.14 : 0}
            className="transition-opacity duration-300"
          />

          {/* Eyes */}
          <g>
            {/* Left eye */}
            <circle cx="110" cy="84" r={isShocked ? 9 : 7} fill="#FFFBEB" />
            <circle cx="111" cy="84" r={isShocked ? 3.5 : 3.2} fill="#1E1B18" />
            {/* Right eye (monocle eye) */}
            <circle cx="149" cy="84" r={isShocked ? 9.5 : 7.2} fill="#FFFBEB" />
            <circle cx="148" cy="84" r={isShocked ? 3.5 : 3.2} fill="#1E1B18" />

            {/* Floating Gold Monocle */}
            <g
              className="transition-transform duration-300"
              style={{
                transformOrigin: '149px 84px',
                transform: isShocked ? 'translate(3px, -5px) rotate(14deg)' : 'translate(0, 0)',
              }}
            >
              <circle
                cx="149"
                cy="84"
                r="13.5"
                fill="rgba(0,240,255,0.08)"
                stroke="#FFD166"
                strokeWidth="2.8"
              />
              <path
                d="M161 88 Q172 108 164 134"
                fill="none"
                stroke="#FFD166"
                strokeWidth="1.6"
                strokeDasharray="3 2"
              />
            </g>

            {/* Eyebrows reflecting mood */}
            <path
              d={
                isAngry
                  ? 'M97 67 L120 75'
                  : isShocked
                    ? 'M98 63 Q110 55 122 65'
                    : isImpressed
                      ? 'M98 68 Q110 64 121 69'
                      : 'M98 70 L120 71'
              }
              stroke="#451A03"
              strokeWidth="4.2"
              strokeLinecap="round"
              fill="none"
              className="transition-all duration-200"
            />
            <path
              d={
                isAngry
                  ? 'M162 67 L139 75'
                  : isShocked
                    ? 'M137 64 Q149 54 161 62'
                    : isImpressed
                      ? 'M138 69 Q149 64 161 68'
                      : 'M139 71 L161 70'
              }
              stroke="#451A03"
              strokeWidth="4.2"
              strokeLinecap="round"
              fill="none"
              className="transition-all duration-200"
            />
          </g>

          {/* Mouth */}
          <g className={speaking ? 'animate-mouth-pulse' : ''} style={{ transformOrigin: '130px 111px' }}>
            {isShocked ? (
              <ellipse cx="130" cy="112" rx="8" ry="10" fill="#451A03" />
            ) : isAngry ? (
              <path
                d="M116 115 Q130 104 144 115"
                stroke="#451A03"
                strokeWidth="4"
                strokeLinecap="round"
                fill="none"
              />
            ) : isImpressed ? (
              <path
                d="M117 109 Q130 119 143 108"
                stroke="#451A03"
                strokeWidth="3.6"
                strokeLinecap="round"
                fill="none"
              />
            ) : (
              <line
                x1="119"
                y1="111"
                x2="141"
                y2="111"
                stroke="#451A03"
                strokeWidth="3.6"
                strokeLinecap="round"
              />
            )}
          </g>

          {/* Aristocratic glowing cyan bowtie */}
          <g transform="translate(130 140)">
            <polygon points="0,0 -18,-10 -18,10" fill="#00F0FF" stroke="#083344" strokeWidth="1.5" />
            <polygon points="0,0 18,-10 18,10" fill="#00F0FF" stroke="#083344" strokeWidth="1.5" />
            <circle cx="0" cy="0" r="5" fill="#E0F2FE" stroke="#083344" strokeWidth="1.5" />
          </g>

          {/* Front ring arc passing over sphere */}
          <g transform="rotate(-14 130 96)">
            <path
              d="M18 96 A112 26 0 0 0 242 96"
              fill="none"
              stroke="url(#saturnRing)"
              strokeWidth="12"
              strokeLinecap="round"
            />
            <path
              d="M38 96 A92 19 0 0 0 222 96"
              fill="none"
              stroke="#FEF9C3"
              strokeWidth="2.8"
              opacity="0.7"
            />
          </g>
        </svg>
      </div>
      <div className="mt-1 text-center">
        <p className="font-mono-tech text-[11px] tracking-widest uppercase text-amber-300/90">
          Prosecution · Counselor Saturn
        </p>
      </div>
    </div>
  );
}

interface SunJudgeProps {
  slamming: boolean;
  compact?: boolean;
}

/**
 * Chief Justice Sol (The Judge) — Radiant Sun wearing dark-gold
 * tribunal sunglasses with an animated plasma gavel.
 */
export function SunJudgeCharacter({ slamming, compact = false }: SunJudgeProps) {
  return (
    <div className={`relative flex items-center justify-center select-none ${compact ? 'w-20 h-20' : 'w-44 h-44 sm:w-52 sm:h-52'}`}>
      {slamming && (
        <span
          aria-hidden="true"
          className="absolute inset-4 rounded-full border-2 border-amber-300/80 animate-shockwave"
        />
      )}
      <svg
        viewBox="0 0 220 200"
        className="w-full h-full overflow-visible"
        role="img"
        aria-label="Chief Justice Sol"
      >
        <defs>
          <radialGradient id="sunHalo" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFD166" stopOpacity="0.34" />
            <stop offset="65%" stopColor="#FF9F1C" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#070913" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="sunCore" cx="42%" cy="38%" r="65%">
            <stop offset="0%" stopColor="#FEF08A" />
            <stop offset="55%" stopColor="#F59E0B" />
            <stop offset="100%" stopColor="#B45309" />
          </radialGradient>
        </defs>
        <circle cx="100" cy="102" r="96" fill="url(#sunHalo)" />

        {/* Rotating corona spikes */}
        <g className="animate-spin-slow" style={{ transformOrigin: '100px 102px' }}>
          {Array.from({ length: 12 }).map((_, i) => (
            <polygon
              key={i}
              points="100,24 91,48 109,48"
              fill={i % 2 === 0 ? '#FFD166' : '#FF9F1C'}
              opacity="0.9"
              transform={`rotate(${i * 30} 100 102)`}
            />
          ))}
        </g>

        {/* Sun Sphere */}
        <circle cx="100" cy="102" r="52" fill="url(#sunCore)" />

        {/* Cool dark-gold tribunal sunglasses */}
        <g>
          <line x1="56" y1="92" x2="144" y2="92" stroke="#1E1B18" strokeWidth="3.5" />
          <rect x="64" y="88" width="32" height="20" rx="6" fill="#0B1120" stroke="#FFD166" strokeWidth="2.5" />
          <rect x="104" y="88" width="32" height="20" rx="6" fill="#0B1120" stroke="#FFD166" strokeWidth="2.5" />
          {/* Specular reflection */}
          <line x1="70" y1="94" x2="79" y2="103" stroke="#00F0FF" strokeWidth="2" opacity="0.65" strokeLinecap="round" />
          <line x1="110" y1="94" x2="119" y2="103" stroke="#00F0FF" strokeWidth="2" opacity="0.65" strokeLinecap="round" />
        </g>

        {/* Judge calm grin */}
        <path
          d="M84 124 Q100 132 116 124"
          stroke="#451A03"
          strokeWidth="3.6"
          strokeLinecap="round"
          fill="none"
        />

        {/* Plasma gavel */}
        <g className={slamming ? 'animate-gavel-slam' : ''} style={{ transformOrigin: '176px 144px' }}>
          <rect x="169" y="86" width="9" height="62" rx="4" fill="#92400E" stroke="#FDE68A" strokeWidth="1.5" />
          <rect
            x="151"
            y="72"
            width="44"
            height="22"
            rx="6"
            fill="#0F172A"
            stroke="#00F0FF"
            strokeWidth="2.5"
          />
          <rect x="157" y="76" width="8" height="14" rx="2" fill="#FFD166" />
          <rect x="181" y="76" width="8" height="14" rx="2" fill="#FFD166" />
        </g>
      </svg>
    </div>
  );
}

interface JurorAvatarProps {
  id: JurorId;
  size?: number;
}

/** Crisp inline SVG mini-avatars for Jupiter, Pluto, and Sagittarius A*. */
export function JurorAvatar({ id, size = 40 }: JurorAvatarProps) {
  if (id === 'jupiter') {
    return (
      <svg width={size} height={size} viewBox="0 0 64 64" role="img" aria-label="Jupiter juror">
        <defs>
          <clipPath id="jupClip">
            <circle cx="32" cy="32" r="26" />
          </clipPath>
        </defs>
        <circle cx="32" cy="32" r="26" fill="#E8B982" />
        <g clipPath="url(#jupClip)">
          <rect x="4" y="10" width="56" height="8" fill="#B45309" opacity="0.7" />
          <rect x="4" y="21" width="56" height="6" fill="#FEF3C7" opacity="0.85" />
          <rect x="4" y="31" width="56" height="9" fill="#9A3412" opacity="0.72" />
          <rect x="4" y="44" width="56" height="7" fill="#FDE68A" opacity="0.7" />
          <ellipse cx="40" cy="36" rx="8" ry="5" fill="#DC2626" stroke="#FDBA74" strokeWidth="1.2" />
        </g>
        <circle cx="32" cy="32" r="26" fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth="1.5" />
      </svg>
    );
  }

  if (id === 'pluto') {
    return (
      <svg width={size} height={size} viewBox="0 0 64 64" role="img" aria-label="Pluto juror">
        <defs>
          <radialGradient id="plutoGrad" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#E0F2FE" />
            <stop offset="60%" stopColor="#94A3B8" />
            <stop offset="100%" stopColor="#475569" />
          </radialGradient>
        </defs>
        <circle cx="32" cy="32" r="25" fill="url(#plutoGrad)" />
        {/* Iconic Tombaugh Regio heart */}
        <path
          d="M32 42 C32 42 20 34 20 27 C20 23.5 23 21 26.2 21 C28.6 21 30.8 22.4 32 24.5 C33.2 22.4 35.4 21 37.8 21 C41 21 44 23.5 44 27 C44 34 32 42 32 42 Z"
          fill="#F8FAFC"
          opacity="0.92"
        />
        <circle cx="32" cy="32" r="25" fill="none" stroke="rgba(125,211,252,0.45)" strokeWidth="1.5" />
      </svg>
    );
  }

  return (
    <svg width={size} height={size} viewBox="0 0 64 64" role="img" aria-label="Sagittarius A* black hole juror">
      <defs>
        <radialGradient id="bhGlow" cx="50%" cy="50%" r="50%">
          <stop offset="28%" stopColor="#000000" />
          <stop offset="52%" stopColor="#FF9F1C" stopOpacity="0.95" />
          <stop offset="72%" stopColor="#A855F7" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#070913" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="32" cy="32" r="29" fill="url(#bhGlow)" />
      <ellipse
        cx="32"
        cy="32"
        rx="25"
        ry="8.5"
        fill="none"
        stroke="#FDE68A"
        strokeWidth="3"
        transform="rotate(-18 32 32)"
      />
      <circle cx="32" cy="32" r="13" fill="#030308" stroke="#FBBF24" strokeWidth="1.6" />
      <path
        d="M11 38 A25 8.5 -18 0 0 53 26"
        fill="none"
        stroke="#FF9F1C"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </svg>
  );
}
