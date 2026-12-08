export function HeroBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      {/* Masked Architectural Coordinate Grid */}
      <div
        className="bg-neo-grid absolute inset-0"
        style={{
          maskImage:
            "radial-gradient(ellipse 92% 90% at 50% 45%, #000 55%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 92% 90% at 50% 45%, #000 55%, transparent 100%)",
        }}
      />

      {/* Atmospheric Glows */}
      <div className="absolute -right-24 -top-24 h-96 w-96 rounded-full bg-[#1679C8]/12 blur-3xl" />
      <div className="absolute -bottom-24 -left-24 h-88 w-88 rounded-full bg-[#FFB703]/14 blur-3xl" />
      <div className="absolute left-1/2 top-10 h-64 w-64 -translate-x-1/2 rounded-full bg-[#0E3B82]/6 blur-3xl" />

      {/* Main Geometric STEM & Rocket SVG Layer */}
      <svg
        viewBox="0 0 1440 760"
        fill="none"
        className="absolute inset-0 h-full w-full"
        preserveAspectRatio="xMidYMid slice"
      >
        {/* Upward Rocket Trajectory Dashed Arc */}
        <path
          d="M-30 700 C 260 550, 560 250, 1185 74"
          stroke="#0E3B82"
          strokeOpacity="0.16"
          strokeWidth="1.75"
          strokeDasharray="6 8"
        />
        {/* Secondary Parallel Orbit Trail */}
        <path
          d="M40 740 C 340 595, 620 295, 1265 112"
          stroke="#FFB703"
          strokeOpacity="0.28"
          strokeWidth="1.5"
          strokeDasharray="3 9"
        />

        {/* Minimalist Geometric Rocket Icon along Trajectory */}
        <g
          transform="translate(1168 62) rotate(36)"
          className="animate-proton-float-alt"
        >
          <path
            d="M0 -18 C7 -8 8 4 6 12 L-6 12 C-8 4 -7 -8 0 -18 Z"
            fill="#0E3B82"
            fillOpacity="0.2"
            stroke="#0E3B82"
            strokeOpacity="0.45"
            strokeWidth="1.5"
          />
          <circle cx="0" cy="-3" r="2.5" fill="#FFB703" fillOpacity="0.8" />
          <path
            d="M-6 8 L-11 14 L-5 12 M6 8 L11 14 L5 12"
            stroke="#0E3B82"
            strokeOpacity="0.4"
            strokeWidth="1.4"
          />
          <path d="M-3 12 L0 20 L3 12 Z" fill="#FFB703" fillOpacity="0.7" />
        </g>

        {/* Multi-Ring Proton Atom (Right / Behind Photo) */}
        <g className="animate-proton-drift" style={{ transformOrigin: "1110px 340px" }}>
          <ellipse
            cx="1110"
            cy="340"
            rx="360"
            ry="136"
            transform="rotate(-18 1110 340)"
            stroke="#0E3B82"
            strokeOpacity="0.16"
            strokeWidth="1.6"
          />
          <ellipse
            cx="1110"
            cy="340"
            rx="295"
            ry="112"
            transform="rotate(24 1110 340)"
            stroke="#FFB703"
            strokeOpacity="0.42"
            strokeWidth="1.75"
            strokeDasharray="6 7"
          />
          <ellipse
            cx="1110"
            cy="340"
            rx="225"
            ry="82"
            transform="rotate(-48 1110 340)"
            stroke="#1679C8"
            strokeOpacity="0.16"
            strokeWidth="1.25"
          />
          <circle cx="835" cy="245" r="5.5" fill="#FFB703" fillOpacity="0.85" />
          <circle cx="1352" cy="422" r="5" fill="#1679C8" fillOpacity="0.6" />
          <circle cx="980" cy="462" r="4" fill="#0E3B82" fillOpacity="0.45" />
        </g>

        {/* Left Edge Geometry: Right Triangle & Wireframe Cube */}
        <g stroke="#0E3B82" strokeOpacity="0.16" strokeWidth="1.5">
          {/* Right Triangle with angle mark */}
          <path d="M52 135 L52 210 L132 210 Z" />
          <path d="M52 194 H68 V210" />
          {/* Wireframe Cube bottom-left */}
          <g transform="translate(46 575)" className="animate-proton-float-alt">
            <polygon points="24,0 48,12 24,24 0,12" />
            <polygon points="0,12 24,24 24,50 0,38" />
            <polygon points="48,12 48,38 24,50 24,24" />
          </g>
        </g>

        {/* Dotted 4x4 Matrix Accent (Top Center-Left) */}
        <g fill="#0E3B82" fillOpacity="0.18">
          {[0, 1, 2, 3].map((row) =>
            [0, 1, 2, 3].map((col) => (
              <circle
                key={`${row}-${col}`}
                cx={620 + col * 14}
                cy={48 + row * 14}
                r="2"
              />
            ))
          )}
        </g>

        {/* 4-Point Gold & Blue Sparkles */}
        <path
          d="M540 120 L544 130 L554 134 L544 138 L540 148 L536 138 L526 134 L536 130 Z"
          fill="#FFB703"
          fillOpacity="0.65"
        />
        <path
          d="M720 640 L723 647 L730 650 L723 653 L720 660 L717 653 L710 650 L717 647 Z"
          fill="#1679C8"
          fillOpacity="0.45"
        />
        <path
          d="M1378 138 L1381 146 L1389 149 L1381 152 L1378 160 L1375 152 L1367 149 L1375 146 Z"
          fill="#FFB703"
          fillOpacity="0.7"
        />

        {/* Corner Registration Crosshairs */}
        <g stroke="#081C44" strokeOpacity="0.22" strokeWidth="1.5">
          <path d="M56 54 H72 M64 46 V62" />
          <path d="M1370 676 H1386 M1378 668 V684" />
        </g>
      </svg>

      {/* Crisp Outer Desktop Margin STEM Chips */}
      <span className="hidden md:inline-flex items-center gap-1.5 rounded-md border border-[#0E3B82]/15 bg-white/75 px-2.5 py-1 font-mono text-[11px] font-bold tracking-wider text-[#081C44]/45 backdrop-blur-xs absolute left-6 bottom-8">
        a² + b² = c²
      </span>
      <span className="hidden lg:inline-flex items-center gap-1.5 rounded-md border border-[#FFB703]/35 bg-[#FFB703]/10 px-2.5 py-1 font-mono text-[11px] font-bold tracking-wider text-[#B45309]/70 absolute left-[46%] top-7">
        H₂O • f(x)
      </span>
      <span className="hidden md:inline-flex items-center gap-1.5 rounded-md border border-[#0E3B82]/15 bg-white/75 px-2.5 py-1 font-mono text-[11px] font-bold tracking-wider text-[#0E3B82]/50 backdrop-blur-xs absolute right-8 top-8">
        ∑ PROTON
      </span>
    </div>
  );
}

export function StatsBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      <div className="bg-neo-dark-grid absolute inset-0" />
      <svg
        viewBox="0 0 1440 220"
        fill="none"
        className="absolute inset-0 h-full w-full"
        preserveAspectRatio="xMidYMid slice"
      >
        {/* Connected Constellation Graph Lines */}
        <path
          d="M-40 190 L210 72 L460 148 L740 48 L1040 142 L1310 56 L1490 120"
          stroke="#FFD000"
          strokeOpacity="0.22"
          strokeWidth="1.5"
        />
        <path
          d="M80 -10 Q 580 210 1340 32"
          stroke="#38BDF8"
          strokeOpacity="0.2"
          strokeWidth="1.5"
          strokeDasharray="5 6"
        />
        {/* Graph Node Beads */}
        <circle cx="210" cy="72" r="4" fill="#FFD000" fillOpacity="0.65" />
        <circle cx="460" cy="148" r="3.5" fill="#38BDF8" fillOpacity="0.6" />
        <circle cx="740" cy="48" r="4.5" fill="#FFD000" fillOpacity="0.7" />
        <circle cx="1040" cy="142" r="3.5" fill="#38BDF8" fillOpacity="0.6" />
        <circle cx="1310" cy="56" r="4" fill="#FFD000" fillOpacity="0.65" />

        {/* Left & Right Angled Speed Chevrons */}
        <g stroke="#FFD000" strokeOpacity="0.32" strokeWidth="2" strokeLinecap="round">
          <path d="M24 90 L38 110 L24 130" />
          <path d="M40 90 L54 110 L40 130" />
          <path d="M1386 90 L1400 110 L1386 130" />
          <path d="M1402 90 L1416 110 L1402 130" />
        </g>
      </svg>
    </div>
  );
}

export function ProgramsBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      <div className="bg-neo-dots absolute inset-0" />
      <div className="absolute -right-28 top-12 h-88 w-88 rounded-full bg-[#1679C8]/11 blur-3xl" />
      <div className="absolute -left-24 bottom-8 h-80 w-80 rounded-full bg-[#FFB703]/13 blur-3xl" />

      <svg
        viewBox="0 0 1440 900"
        fill="none"
        className="absolute inset-0 h-full w-full"
        preserveAspectRatio="xMidYMid slice"
      >
        {/* Top-Right Protractor / Compass Arc with Degree Ticks */}
        <g transform="translate(1370 86)">
          <circle
            cx="0"
            cy="0"
            r="225"
            stroke="#0E3B82"
            strokeOpacity="0.14"
            strokeWidth="1.6"
          />
          <circle
            cx="0"
            cy="0"
            r="175"
            stroke="#D97706"
            strokeOpacity="0.24"
            strokeWidth="1.5"
            strokeDasharray="6 7"
          />
          <circle cx="-175" cy="0" r="4.5" fill="#FFB703" fillOpacity="0.7" />
          <line x1="-225" y1="0" x2="-206" y2="0" stroke="#0E3B82" strokeOpacity="0.25" strokeWidth="2" />
          <line x1="-159" y1="159" x2="-145" y2="145" stroke="#0E3B82" strokeOpacity="0.25" strokeWidth="2" />
          <line x1="0" y1="225" x2="0" y2="206" stroke="#0E3B82" strokeOpacity="0.25" strokeWidth="2" />
        </g>

        {/* Bottom-Left Parabola Coordinate Graph (y = x^2) */}
        <g transform="translate(46 660)" stroke="#0E3B82" strokeOpacity="0.15" strokeWidth="1.5">
          <line x1="0" y1="170" x2="190" y2="170" />
          <line x1="95" y1="20" x2="95" y2="195" />
          <path
            d="M18 45 Q 95 215 172 45"
            stroke="#1679C8"
            strokeOpacity="0.25"
            strokeWidth="2"
          />
          <circle cx="95" cy="130" r="4" fill="#FFB703" fillOpacity="0.7" stroke="none" />
        </g>

        {/* Subtle Sine Wave Accent Top-Left */}
        <path
          d="M-20 150 Q 45 105 110 150 T 240 150 T 370 150"
          stroke="#0E3B82"
          strokeOpacity="0.1"
          strokeWidth="1.5"
        />

        {/* Dotted 4x4 Matrix Block Bottom-Right */}
        <g fill="#0E3B82" fillOpacity="0.16">
          {[0, 1, 2, 3].map((row) =>
            [0, 1, 2, 3].map((col) => (
              <circle
                key={`${row}-${col}`}
                cx={1340 + col * 14}
                cy={760 + row * 14}
                r="2"
              />
            ))
          )}
        </g>

        {/* Sparkle Stars */}
        <path
          d="M720 66 L724 75 L733 79 L724 83 L720 92 L716 83 L707 79 L716 75 Z"
          fill="#FFB703"
          fillOpacity="0.6"
        />
        <path
          d="M1260 520 L1263 527 L1270 530 L1263 533 L1260 540 L1257 533 L1250 530 L1257 527 Z"
          fill="#1679C8"
          fillOpacity="0.4"
        />

        {/* Architectural Corner Registration Marks */}
        <g stroke="#081C44" strokeOpacity="0.2" strokeWidth="1.5">
          <path d="M40 48 H56 M48 40 V56" />
          <path d="M1384 852 H1400 M1392 844 V860" />
        </g>
      </svg>

      {/* Outer Margin Formula Chips */}
      <span className="hidden xl:inline-flex rounded-md border border-[#0E3B82]/15 bg-white/80 px-2.5 py-1 font-mono text-[11px] font-bold text-[#081C44]/40 absolute left-6 top-28">
        ∫ f(x)dx
      </span>
      <span className="hidden xl:inline-flex rounded-md border border-[#D97706]/25 bg-white/80 px-2.5 py-1 font-mono text-[11px] font-bold text-[#B45309]/55 absolute right-6 bottom-20">
        v = s / t
      </span>
    </div>
  );
}

export function AboutBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      <div
        className="bg-neo-grid absolute inset-0 opacity-85"
        style={{
          maskImage:
            "linear-gradient(to bottom, transparent 0%, #000 16%, #000 84%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to bottom, transparent 0%, #000 16%, #000 84%, transparent 100%)",
        }}
      />
      <div className="absolute left-10 top-1/2 h-88 w-88 -translate-y-1/2 rounded-full bg-[#FFB703]/12 blur-3xl" />
      <div className="absolute right-10 top-16 h-72 w-72 rounded-full bg-[#1679C8]/9 blur-3xl" />

      <svg
        viewBox="0 0 1440 720"
        fill="none"
        className="absolute inset-0 h-full w-full"
        preserveAspectRatio="xMidYMid slice"
      >
        {/* Concentric Atomic / Proton Rings behind Left Photo */}
        <g className="animate-proton-drift" style={{ transformOrigin: "290px 360px" }}>
          <circle
            cx="290"
            cy="360"
            r="268"
            stroke="#0E3B82"
            strokeOpacity="0.14"
            strokeWidth="1.5"
          />
          <circle
            cx="290"
            cy="360"
            r="224"
            stroke="#FFB703"
            strokeOpacity="0.34"
            strokeWidth="1.75"
            strokeDasharray="6 8"
          />
          <circle cx="88" cy="264" r="5" fill="#FFB703" fillOpacity="0.8" />
          <circle cx="485" cy="480" r="4.5" fill="#1679C8" fillOpacity="0.6" />
        </g>

        {/* Right Margin Geometric Graduation Cap + Open Book Watermark */}
        <g
          transform="translate(1265 110) rotate(8)"
          stroke="#0E3B82"
          strokeOpacity="0.14"
          strokeWidth="1.75"
          className="animate-proton-float-alt"
        >
          {/* Graduation Cap */}
          <polygon points="50,0 100,22 50,44 0,22" fill="#0E3B82" fillOpacity="0.04" />
          <path d="M22 32 V52 C22 58 78 58 78 52 V32" />
          <path d="M94 25 V52" stroke="#FFB703" strokeOpacity="0.45" />
          <circle cx="94" cy="54" r="3" fill="#FFB703" fillOpacity="0.55" stroke="none" />
          {/* Open Book Below */}
          <path d="M12 88 Q 31 80 50 88 Q 69 80 88 88 V118 Q 69 110 50 118 Q 31 110 12 118 Z" />
          <line x1="50" y1="88" x2="50" y2="118" />
        </g>

        {/* Corner Drafting Brackets */}
        <path
          d="M1355 60 H1392 V97"
          stroke="#081C44"
          strokeOpacity="0.18"
          strokeWidth="1.75"
        />
        <path
          d="M85 660 H48 V623"
          stroke="#081C44"
          strokeOpacity="0.18"
          strokeWidth="1.75"
        />
      </svg>

      <span className="hidden md:inline-flex rounded-md border border-[#0E3B82]/15 bg-white/80 px-2.5 py-1 font-mono text-[11px] font-bold tracking-wider text-[#081C44]/40 absolute right-10 top-10">
        π ≈ 3.14159
      </span>
      <span className="hidden md:inline-flex rounded-md border border-[#FFB703]/35 bg-[#FFB703]/10 px-2.5 py-1 font-mono text-[11px] font-bold tracking-wider text-[#B45309]/65 absolute right-12 bottom-10">
        E = mc²
      </span>
    </div>
  );
}

export function ValuesBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      <div className="bg-neo-dots absolute inset-0" />
      <div className="absolute -left-24 top-16 h-88 w-88 rounded-full bg-[#1679C8]/11 blur-3xl" />
      <div className="absolute -right-20 bottom-10 h-88 w-88 rounded-full bg-[#FFB703]/13 blur-3xl" />

      <svg
        viewBox="0 0 1440 820"
        fill="none"
        className="absolute inset-0 h-full w-full"
        preserveAspectRatio="xMidYMid slice"
      >
        {/* Multi-Cell Molecular / Hexagon Lattice (Left) */}
        <g stroke="#0E3B82" strokeOpacity="0.15" strokeWidth="1.6">
          <polygon points="88,610 143,578 198,610 198,674 143,706 88,674" />
          <polygon points="198,610 253,578 308,610 308,674 253,706 198,674" />
          <polygon points="143,514 198,482 253,514 253,578 198,610 143,578" />
          <line x1="198" y1="482" x2="198" y2="438" />
          <line x1="308" y1="674" x2="352" y2="698" />
        </g>
        <circle cx="198" cy="438" r="5" fill="#FFB703" fillOpacity="0.7" />
        <circle cx="198" cy="610" r="4" fill="#1679C8" fillOpacity="0.55" />
        <circle cx="352" cy="698" r="4" fill="#FFB703" fillOpacity="0.65" />

        {/* Right Side Geometric Prism + Orbit Sweep */}
        <path
          d="M1020 -10 Q 1240 190 1480 120"
          stroke="#0E3B82"
          strokeOpacity="0.14"
          strokeWidth="1.6"
          strokeDasharray="6 7"
        />
        <g
          transform="translate(1310 590)"
          stroke="#0E3B82"
          strokeOpacity="0.15"
          strokeWidth="1.5"
          className="animate-proton-float-alt"
        >
          <polygon points="45,0 90,78 0,78" />
          <line x1="45" y1="0" x2="62" y2="78" />
        </g>

        {/* Scattered Sparkle Stars */}
        <path
          d="M460 112 L463 120 L471 123 L463 126 L460 134 L457 126 L449 123 L457 120 Z"
          fill="#FFB703"
          fillOpacity="0.65"
        />
        <path
          d="M1360 190 L1364 199 L1373 203 L1364 207 L1360 216 L1356 207 L1347 203 L1356 199 Z"
          fill="#1679C8"
          fillOpacity="0.45"
        />
      </svg>
    </div>
  );
}

export function CtaBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      <div className="bg-neo-dark-grid absolute inset-0" />
      <div className="absolute -right-16 -top-16 h-80 w-80 rounded-full bg-[#FFD000]/16 blur-3xl" />
      <div className="absolute -left-16 -bottom-16 h-80 w-80 rounded-full bg-[#38BDF8]/16 blur-3xl" />

      <svg
        viewBox="0 0 1440 360"
        fill="none"
        className="absolute inset-0 h-full w-full"
        preserveAspectRatio="xMidYMid slice"
      >
        {/* Ascending Dashed Rocket Trail & Rocket Icon */}
        <path
          d="M80 340 Q 480 260 980 68"
          stroke="#FFD000"
          strokeOpacity="0.22"
          strokeWidth="1.5"
          strokeDasharray="6 8"
        />
        <g transform="translate(994 62) rotate(52)" className="animate-proton-float-alt">
          <path
            d="M0 -14 C5 -6 6 3 4 10 L-4 10 C-6 3 -5 -6 0 -14 Z"
            fill="#FFD000"
            fillOpacity="0.35"
            stroke="#FFD000"
            strokeOpacity="0.7"
            strokeWidth="1.5"
          />
          <path d="M-2.5 10 L0 16 L2.5 10 Z" fill="#FFD000" fillOpacity="0.8" />
        </g>

        {/* Intersecting Dual Proton Orbits */}
        <g className="animate-proton-drift" style={{ transformOrigin: "1240px 160px" }}>
          <ellipse
            cx="1240"
            cy="160"
            rx="250"
            ry="92"
            transform="rotate(-18 1240 160)"
            stroke="#FFD000"
            strokeOpacity="0.28"
            strokeWidth="2"
          />
          <ellipse
            cx="1240"
            cy="160"
            rx="195"
            ry="70"
            transform="rotate(24 1240 160)"
            stroke="#38BDF8"
            strokeOpacity="0.26"
            strokeWidth="1.5"
            strokeDasharray="5 7"
          />
          <circle cx="1402" cy="94" r="5" fill="#FFD000" fillOpacity="0.85" />
          <circle cx="1090" cy="214" r="4.5" fill="#38BDF8" fillOpacity="0.75" />
        </g>

        {/* Speed Chevrons Left Margin */}
        <g stroke="#FFD000" strokeOpacity="0.28" strokeWidth="2" strokeLinecap="round">
          <path d="M30 155 L46 175 L30 195" />
          <path d="M48 155 L64 175 L48 195" />
          <path d="M66 155 L82 175 L66 195" />
        </g>

        {/* Starfield Sparkles */}
        <path
          d="M610 56 L613 64 L621 67 L613 70 L610 78 L607 70 L599 67 L607 64 Z"
          fill="#FFD000"
          fillOpacity="0.65"
        />
        <path
          d="M780 284 L783 291 L790 294 L783 297 L780 304 L777 297 L770 294 L777 291 Z"
          fill="#38BDF8"
          fillOpacity="0.6"
        />

        <g stroke="#FFFFFF" strokeOpacity="0.2" strokeWidth="1.5">
          <path d="M52 52 H68 M60 44 V60" />
          <path d="M1376 308 H1392 M1384 300 V316" />
        </g>
      </svg>
    </div>
  );
}
