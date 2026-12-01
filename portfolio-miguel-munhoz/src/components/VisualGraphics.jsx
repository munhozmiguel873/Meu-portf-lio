export function HeroVisual() {
  return (
    <div className="border border-border-subtle bg-bg-surface rounded-card p-5 sm:p-7">
      <div className="flex items-center justify-between border-b border-border-subtle pb-4 mb-5">
        <span className="font-display text-xs uppercase tracking-[0.2em] text-text-secondary">
          SYS // WEB.DEV
        </span>
        <div className="flex items-center gap-2" aria-hidden="true">
          <span className="h-2 w-2 border border-border-strong bg-bg-primary" />
          <span className="h-2 w-2 bg-text-secondary" />
          <span className="h-2 w-2 bg-text-primary" />
        </div>
      </div>

      <svg
        viewBox="0 0 420 360"
        className="w-full h-auto block"
        role="img"
        aria-label="Composição geométrica minimalista representando arquitetura de software e interfaces web em preto, branco e cinza"
      >
        <rect x="0" y="0" width="420" height="360" fill="#0B0B0B" />

        {/* Architectural grid lines */}
        <line x1="70" y1="0" x2="70" y2="360" stroke="#1E1E1E" strokeWidth="1" />
        <line x1="140" y1="0" x2="140" y2="360" stroke="#1E1E1E" strokeWidth="1" />
        <line x1="210" y1="0" x2="210" y2="360" stroke="#262626" strokeWidth="1" />
        <line x1="280" y1="0" x2="280" y2="360" stroke="#1E1E1E" strokeWidth="1" />
        <line x1="350" y1="0" x2="350" y2="360" stroke="#1E1E1E" strokeWidth="1" />

        <line x1="0" y1="72" x2="420" y2="72" stroke="#1E1E1E" strokeWidth="1" />
        <line x1="0" y1="144" x2="420" y2="144" stroke="#1E1E1E" strokeWidth="1" />
        <line x1="0" y1="216" x2="420" y2="216" stroke="#262626" strokeWidth="1" />
        <line x1="0" y1="288" x2="420" y2="288" stroke="#1E1E1E" strokeWidth="1" />

        {/* Outer technical frame */}
        <rect
          x="28"
          y="28"
          width="364"
          height="304"
          fill="none"
          stroke="#262626"
          strokeWidth="1"
        />

        {/* Primary system wireframe block */}
        <rect
          x="52"
          y="54"
          width="210"
          height="136"
          fill="#141414"
          stroke="#F5F5F5"
          strokeWidth="1.25"
        />
        <line
          x1="52"
          y1="82"
          x2="262"
          y2="82"
          stroke="#404040"
          strokeWidth="1"
        />
        <rect x="68" y="65" width="38" height="6" fill="#F5F5F5" />
        <rect x="228" y="65" width="18" height="6" fill="#A3A3A3" />

        {/* Code structure lines inside main block */}
        <rect x="68" y="100" width="96" height="8" fill="#F5F5F5" />
        <rect x="68" y="118" width="142" height="5" fill="#A3A3A3" />
        <rect x="68" y="131" width="118" height="5" fill="#404040" />
        <rect x="68" y="154" width="64" height="18" fill="#F5F5F5" />
        <rect
          x="140"
          y="154"
          width="64"
          height="18"
          fill="none"
          stroke="#A3A3A3"
          strokeWidth="1"
        />

        {/* Secondary data node */}
        <rect
          x="282"
          y="54"
          width="86"
          height="86"
          fill="#141414"
          stroke="#404040"
          strokeWidth="1"
        />
        <circle
          cx="325"
          cy="97"
          r="24"
          fill="none"
          stroke="#F5F5F5"
          strokeWidth="1.25"
        />
        <circle cx="325" cy="97" r="5" fill="#F5F5F5" />

        {/* Lower connected module */}
        <rect
          x="140"
          y="216"
          width="228"
          height="90"
          fill="#141414"
          stroke="#A3A3A3"
          strokeWidth="1"
        />
        <rect x="158" y="236" width="52" height="4" fill="#A3A3A3" />
        <rect x="158" y="250" width="140" height="8" fill="#F5F5F5" />
        <rect x="158" y="268" width="188" height="4" fill="#404040" />
        <rect x="158" y="280" width="112" height="4" fill="#404040" />

        {/* Connection paths */}
        <path
          d="M96 190 V261 H140"
          fill="none"
          stroke="#A3A3A3"
          strokeWidth="1"
        />
        <path
          d="M325 140 V216"
          fill="none"
          stroke="#404040"
          strokeWidth="1"
          strokeDasharray="4 4"
        />
        <rect x="92" y="257" width="8" height="8" fill="#F5F5F5" />

        {/* Corner registration ticks */}
        <path d="M22 36 V22 H36" fill="none" stroke="#F5F5F5" strokeWidth="1.5" />
        <path d="M384 22 H398 V36" fill="none" stroke="#F5F5F5" strokeWidth="1.5" />
        <path d="M22 324 V338 H36" fill="none" stroke="#F5F5F5" strokeWidth="1.5" />
        <path d="M384 338 H398 V324" fill="none" stroke="#F5F5F5" strokeWidth="1.5" />
      </svg>

      <div className="mt-4 flex items-center justify-between text-xs text-text-secondary">
        <span>SENAI · SESI</span>
        <span>PYTHON / JS / REACT</span>
      </div>
    </div>
  )
}

export function ProjectVisual({ type, alt }) {
  return (
    <svg
      viewBox="0 0 400 240"
      className="w-full h-full block bg-bg-primary"
      role="img"
      aria-label={alt}
    >
      <rect width="400" height="240" fill="#0B0B0B" />
      <line x1="0" y1="60" x2="400" y2="60" stroke="#181818" strokeWidth="1" />
      <line x1="0" y1="120" x2="400" y2="120" stroke="#181818" strokeWidth="1" />
      <line x1="0" y1="180" x2="400" y2="180" stroke="#181818" strokeWidth="1" />
      <line x1="100" y1="0" x2="100" y2="240" stroke="#181818" strokeWidth="1" />
      <line x1="200" y1="0" x2="200" y2="240" stroke="#181818" strokeWidth="1" />
      <line x1="300" y1="0" x2="300" y2="240" stroke="#181818" strokeWidth="1" />

      {type === 'landing' && (
        <g>
          <rect
            x="40"
            y="32"
            width="320"
            height="176"
            fill="#141414"
            stroke="#404040"
            strokeWidth="1"
          />
          <line x1="40" y1="62" x2="360" y2="62" stroke="#262626" strokeWidth="1" />
          <rect x="58" y="44" width="44" height="6" fill="#F5F5F5" />
          <rect x="272" y="44" width="28" height="6" fill="#A3A3A3" />
          <rect x="310" y="44" width="32" height="6" fill="#A3A3A3" />

          <rect x="58" y="84" width="160" height="14" fill="#F5F5F5" />
          <rect x="58" y="106" width="128" height="6" fill="#A3A3A3" />
          <rect x="58" y="120" width="112" height="6" fill="#404040" />
          <rect x="58" y="144" width="84" height="24" fill="#F5F5F5" />

          <rect
            x="244"
            y="84"
            width="98"
            height="100"
            fill="#0B0B0B"
            stroke="#A3A3A3"
            strokeWidth="1"
          />
          <line x1="244" y1="134" x2="342" y2="134" stroke="#262626" strokeWidth="1" />
          <circle cx="293" cy="109" r="10" fill="none" stroke="#F5F5F5" strokeWidth="1.25" />
          <rect x="260" y="150" width="66" height="6" fill="#A3A3A3" />
          <rect x="260" y="164" width="46" height="6" fill="#404040" />
        </g>
      )}

      {type === 'notifications' && (
        <g>
          <rect
            x="56"
            y="36"
            width="288"
            height="46"
            fill="#141414"
            stroke="#F5F5F5"
            strokeWidth="1.25"
          />
          <rect x="74" y="51" width="16" height="16" fill="#F5F5F5" />
          <rect x="106" y="51" width="128" height="6" fill="#F5F5F5" />
          <rect x="106" y="63" width="184" height="4" fill="#A3A3A3" />

          <rect
            x="56"
            y="97"
            width="288"
            height="46"
            fill="#141414"
            stroke="#404040"
            strokeWidth="1"
          />
          <rect
            x="74"
            y="112"
            width="16"
            height="16"
            fill="none"
            stroke="#A3A3A3"
            strokeWidth="1.25"
          />
          <rect x="106" y="112" width="110" height="6" fill="#F5F5F5" />
          <rect x="106" y="124" width="160" height="4" fill="#A3A3A3" />

          <rect
            x="56"
            y="158"
            width="288"
            height="46"
            fill="#141414"
            stroke="#262626"
            strokeWidth="1"
          />
          <rect x="74" y="173" width="16" height="16" fill="#262626" />
          <rect x="106" y="173" width="92" height="6" fill="#A3A3A3" />
          <rect x="106" y="185" width="142" height="4" fill="#404040" />
        </g>
      )}

      {type === 'worldcup' && (
        <g>
          <rect
            x="40"
            y="28"
            width="320"
            height="184"
            fill="#141414"
            stroke="#404040"
            strokeWidth="1"
          />
          {/* Header & tabs */}
          <rect x="56" y="42" width="108" height="8" fill="#F5F5F5" />
          <rect x="242" y="40" width="48" height="14" fill="#F5F5F5" />
          <rect
            x="296"
            y="40"
            width="48"
            height="14"
            fill="#0B0B0B"
            stroke="#404040"
            strokeWidth="1"
          />

          {/* Search & group filter bar */}
          <rect
            x="56"
            y="66"
            width="180"
            height="16"
            fill="#0B0B0B"
            stroke="#404040"
            strokeWidth="1"
          />
          <rect x="244" y="66" width="22" height="16" fill="#F5F5F5" />
          <rect x="272" y="66" width="22" height="16" fill="#262626" />
          <rect x="300" y="66" width="22" height="16" fill="#262626" />
          <rect x="328" y="66" width="16" height="16" fill="#262626" />

          {/* Grid cards */}
          <rect
            x="56"
            y="96"
            width="88"
            height="98"
            fill="#0B0B0B"
            stroke="#A3A3A3"
            strokeWidth="1"
          />
          <rect x="68" y="110" width="28" height="18" fill="#F5F5F5" />
          <rect x="68" y="138" width="60" height="6" fill="#F5F5F5" />
          <rect x="68" y="152" width="46" height="4" fill="#A3A3A3" />
          <rect x="68" y="164" width="36" height="4" fill="#404040" />

          <rect
            x="156"
            y="96"
            width="88"
            height="98"
            fill="#0B0B0B"
            stroke="#404040"
            strokeWidth="1"
          />
          <rect x="168" y="110" width="28" height="18" fill="#A3A3A3" />
          <rect x="168" y="138" width="60" height="6" fill="#F5F5F5" />
          <rect x="168" y="152" width="46" height="4" fill="#A3A3A3" />
          <rect x="168" y="164" width="36" height="4" fill="#404040" />

          <rect
            x="256"
            y="96"
            width="88"
            height="98"
            fill="#0B0B0B"
            stroke="#404040"
            strokeWidth="1"
          />
          <rect x="268" y="110" width="28" height="18" fill="#262626" />
          <rect x="268" y="138" width="60" height="6" fill="#F5F5F5" />
          <rect x="268" y="152" width="46" height="4" fill="#A3A3A3" />
          <rect x="268" y="164" width="36" height="4" fill="#404040" />
        </g>
      )}
    </svg>
  )
}
