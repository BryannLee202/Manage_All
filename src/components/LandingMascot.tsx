interface BrandMarkProps {
  size?: number;
}

/**
 * Clean Geometric Planner Brand Mark (No animals / no Duolingo-style mascot)
 */
export function ManageAllLogo({ size = 38 }: BrandMarkProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      style={{ flexShrink: 0 }}
    >
      <defs>
        <linearGradient id="maBrandGrad" x1="0" y1="0" x2="120" y2="120" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#2EA7E0" />
          <stop offset="100%" stopColor="#5CA62B" />
        </linearGradient>
      </defs>
      <rect x="8" y="14" width="104" height="98" rx="28" fill="url(#maBrandGrad)" />
      <rect x="33" y="6" width="12" height="20" rx="6" fill="#F5B731" />
      <rect x="75" y="6" width="12" height="20" rx="6" fill="#F5B731" />
      <rect x="20" y="34" width="80" height="66" rx="18" fill="#FFFFFF" />
      <path
        d="M39 67 L54 81 L83 51"
        stroke="#5CA62B"
        strokeWidth="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="88" cy="40" r="10" fill="#F5B731" />
    </svg>
  );
}

/**
 * Backward-compatible alias used in App.tsx header
 */
export function TichTacMascot({ size = 38 }: BrandMarkProps) {
  return <ManageAllLogo size={size} />;
}

/**
 * Subtle Hidden Scenic Backdrop ("ẩn ở dưới" like yupyup.me)
 * Soft low-opacity watercolor horizon + sky wash behind clean content
 */
export function SubtleHiddenHeroBackdrop() {
  return (
    <div className="sb-hidden-backdrop" aria-hidden="true">
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 1440 760"
        preserveAspectRatio="xMidYMax slice"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="softSky" x1="720" y1="0" x2="720" y2="540" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#2EA7E0" stopOpacity="0.28" />
            <stop offset="55%" stopColor="#8FD8F8" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#FDE2B8" stopOpacity="0.26" />
          </linearGradient>
          <linearGradient id="softHill1" x1="720" y1="440" x2="720" y2="760" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#5CA62B" stopOpacity="0.36" />
            <stop offset="100%" stopColor="#45821D" stopOpacity="0.18" />
          </linearGradient>
          <linearGradient id="softHill2" x1="720" y1="530" x2="720" y2="760" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#2EA7E0" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#5CA62B" stopOpacity="0.16" />
          </linearGradient>
        </defs>

        <rect width="1440" height="760" fill="url(#softSky)" />

        {/* Soft blurred sun glow */}
        <circle cx="1080" cy="180" r="190" fill="#FDE2B8" opacity="0.35" />
        <circle cx="240" cy="120" r="150" fill="#8FD8F8" opacity="0.22" />

        {/* Soft clouds */}
        <g fill="#FFFFFF" opacity="0.55">
          <ellipse cx="260" cy="210" rx="115" ry="30" />
          <ellipse cx="320" cy="196" rx="68" ry="24" />
          <ellipse cx="1160" cy="190" rx="130" ry="32" />
          <ellipse cx="1100" cy="176" rx="75" ry="26" />
        </g>

        {/* Distant faded hills & bay */}
        <path
          d="M0 510 C 320 430, 640 560, 1000 470 C 1220 415, 1360 465, 1440 495 L 1440 760 L 0 760 Z"
          fill="url(#softHill1)"
        />
        <path
          d="M0 590 C 380 530, 780 630, 1140 555 C 1290 525, 1390 555, 1440 575 L 1440 760 L 0 760 Z"
          fill="url(#softHill2)"
        />
      </svg>
    </div>
  );
}

/**
 * Organic Scalloped Cloud / Rolling Hill Wave Divider
 */
export function HeroScallopWave({ fill = '#F7F8F6' }: { fill?: string }) {
  return (
    <div className="sb-wave-bottom" aria-hidden="true">
      <svg viewBox="0 0 1440 104" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
        <path
          d="M0,58 C110,22 210,28 310,56 C410,18 520,14 620,52 C720,10 840,8 940,52 C1040,18 1150,20 1250,56 C1330,28 1395,32 1440,52 L1440,104 L0,104 Z"
          fill="#FFFFFF"
          opacity="0.72"
        />
        <path
          d="M0,68 C110,34 210,40 310,66 C410,30 520,26 620,62 C720,22 840,20 940,62 C1040,30 1150,32 1250,66 C1330,40 1395,44 1440,62 L1440,104 L0,104 Z"
          fill={fill}
        />
      </svg>
    </div>
  );
}

/**
 * Smooth Organic Wave Transition between Sections
 */
export function OrganicSectionWave({
  topBg,
  bottomFill,
  flip = false,
}: {
  topBg: string;
  bottomFill: string;
  flip?: boolean;
}) {
  return (
    <div
      className="sb-wave-divider"
      style={{ backgroundColor: topBg, lineHeight: 0 }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 64"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ transform: flip ? 'scaleX(-1)' : undefined }}
      >
        <path
          d="M0,26 C240,64 480,0 720,28 C960,56 1200,8 1440,32 L1440,64 L0,64 Z"
          fill={bottomFill}
        />
      </svg>
    </div>
  );
}

/**
 * Subtle Geometric Arcs & Lines behind Section 2 (4 Tilted Showcase Cards)
 */
export function SubtleGeometricBackdrop() {
  return (
    <svg
      className="sb-geo-pattern"
      width="100%"
      height="100%"
      viewBox="0 0 1200 600"
      preserveAspectRatio="xMidYMid slice"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <rect
        x="48"
        y="24"
        width="1104"
        height="552"
        rx="32"
        stroke="rgba(30, 43, 51, 0.06)"
        strokeWidth="1.5"
      />
      <circle cx="600" cy="600" r="520" stroke="rgba(30, 43, 51, 0.05)" strokeWidth="1.2" />
      <circle cx="600" cy="600" r="370" stroke="rgba(30, 43, 51, 0.05)" strokeWidth="1.2" />
      <line x1="600" y1="40" x2="600" y2="600" stroke="rgba(30, 43, 51, 0.04)" strokeWidth="1.2" />
      <line x1="120" y1="120" x2="600" y2="600" stroke="rgba(30, 43, 51, 0.04)" strokeWidth="1.2" />
      <line x1="1080" y1="120" x2="600" y2="600" stroke="rgba(30, 43, 51, 0.04)" strokeWidth="1.2" />
    </svg>
  );
}

/**
 * 4 Clean Lineless 2D Flat Vector Card Artworks (Zero owls / zero animals)
 */
export function ShowcaseCardArt({ index }: { index: number }) {
  if (index === 0) {
    // Card 1: Deadline Radar & Bell
    return (
      <svg viewBox="0 0 300 360" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: '100%', display: 'block' }}>
        <defs>
          <linearGradient id="c1Sky" x1="150" y1="0" x2="150" y2="360" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#8FD8F8" />
            <stop offset="65%" stopColor="#E9F6FD" />
            <stop offset="100%" stopColor="#E9F3E6" />
          </linearGradient>
        </defs>
        <rect width="300" height="360" fill="url(#c1Sky)" />
        <circle cx="235" cy="70" r="40" fill="#FDE2B8" />
        <path d="M0 280 Q90 245 180 275 T300 260 L300 360 L0 360 Z" fill="#82C955" />
        {/* Floating Checklist Card */}
        <rect x="46" y="102" width="208" height="175" rx="22" fill="#FFFFFF" />
        <rect x="68" y="132" width="26" height="26" rx="8" fill="#5CA62B" />
        <path d="M74 145 L79 150 L88 140" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="106" y="138" width="122" height="13" rx="6.5" fill="#DCE7DF" />
        <rect x="68" y="176" width="26" height="26" rx="8" fill="#FFE8E2" />
        <rect x="106" y="182" width="104" height="13" rx="6.5" fill="#F7D4CB" />
        <rect x="68" y="220" width="26" height="26" rx="8" fill="#FFF3D1" />
        <rect x="106" y="226" width="116" height="13" rx="6.5" fill="#F3E5BA" />
        {/* Golden Bell Badge */}
        <circle cx="232" cy="108" r="30" fill="#F5B731" />
        <path d="M232 91 C224 91 219 97 219 105 L219 114 L214 119 L250 119 L245 114 L245 105 C245 97 240 91 232 91 Z" fill="#FFFFFF" />
        <circle cx="232" cy="123" r="4" fill="#FFFFFF" />
      </svg>
    );
  }

  if (index === 1) {
    // Card 2: Multi-Horizon Calendar (Week / Month / Year)
    return (
      <svg viewBox="0 0 300 360" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: '100%', display: 'block' }}>
        <defs>
          <linearGradient id="c2Sky" x1="150" y1="0" x2="150" y2="360" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#6EC6F0" />
            <stop offset="70%" stopColor="#DDF3FC" />
            <stop offset="100%" stopColor="#E9F3E6" />
          </linearGradient>
        </defs>
        <rect width="300" height="360" fill="url(#c2Sky)" />
        <ellipse cx="75" cy="76" rx="48" ry="16" fill="#FFFFFF" opacity="0.7" />
        <ellipse cx="240" cy="110" rx="42" ry="14" fill="#FFFFFF" opacity="0.6" />
        <path d="M0 290 Q150 250 300 295 L300 360 L0 360 Z" fill="#6BB83B" />
        {/* Layered Calendar Sheets */}
        <rect x="64" y="88" width="182" height="190" rx="22" fill="#E9F3E6" />
        <rect x="46" y="106" width="186" height="186" rx="22" fill="#FFFFFF" />
        <rect x="46" y="106" width="186" height="46" rx="18" fill="#2EA7E0" />
        <rect x="82" y="94" width="14" height="24" rx="7" fill="#F5B731" />
        <rect x="182" y="94" width="14" height="24" rx="7" fill="#F5B731" />
        {/* Grid dots */}
        <rect x="68" y="172" width="34" height="26" rx="8" fill="#E9F3E6" />
        <rect x="112" y="172" width="34" height="26" rx="8" fill="#5CA62B" />
        <rect x="156" y="172" width="34" height="26" rx="8" fill="#FFF3D1" />
        <rect x="68" y="210" width="34" height="26" rx="8" fill="#F5B731" />
        <rect x="112" y="210" width="34" height="26" rx="8" fill="#E9F3E6" />
        <rect x="156" y="210" width="34" height="26" rx="8" fill="#2EA7E0" opacity="0.3" />
        <rect x="68" y="248" width="78" height="20" rx="10" fill="#E9F3E6" />
      </svg>
    );
  }

  if (index === 2) {
    // Card 3: 1-Tap Work Shift & Clock
    return (
      <svg viewBox="0 0 300 360" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: '100%', display: 'block' }}>
        <defs>
          <linearGradient id="c3Sky" x1="150" y1="0" x2="150" y2="360" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FDE2B8" />
            <stop offset="55%" stopColor="#FFF8E8" />
            <stop offset="100%" stopColor="#E9F3E6" />
          </linearGradient>
        </defs>
        <rect width="300" height="360" fill="url(#c3Sky)" />
        <path d="M0 285 Q130 250 300 285 L300 360 L0 360 Z" fill="#5CA62B" />
        {/* Sun-Clock Centerpiece */}
        <circle cx="150" cy="172" r="78" fill="#F5B731" opacity="0.24" />
        <circle cx="150" cy="172" r="58" fill="#F5B731" />
        <circle cx="150" cy="172" r="44" fill="#FFFFFF" />
        <path d="M150 144 V172 L171 184" stroke="#5CA62B" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
        {/* Floating Hour Pills */}
        <rect x="34" y="88" width="84" height="34" rx="17" fill="#FFFFFF" />
        <circle cx="52" cy="105" r="8" fill="#5CA62B" />
        <rect x="68" y="100" width="36" height="10" rx="5" fill="#DCE7DF" />
        <rect x="184" y="232" width="88" height="34" rx="17" fill="#FFFFFF" />
        <circle cx="202" cy="249" r="8" fill="#2EA7E0" />
        <rect x="218" y="244" width="40" height="10" rx="5" fill="#D5EDF8" />
      </svg>
    );
  }

  // Card 4: Step-by-step Subtask Summit (No animals)
  return (
    <svg viewBox="0 0 300 360" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: '100%', display: 'block' }}>
      <defs>
        <linearGradient id="c4Sky" x1="150" y1="0" x2="150" y2="360" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#7FD1F5" />
          <stop offset="68%" stopColor="#EAF7FC" />
          <stop offset="100%" stopColor="#E9F3E6" />
        </linearGradient>
      </defs>
      <rect width="300" height="360" fill="url(#c4Sky)" />
      <circle cx="64" cy="74" r="32" fill="#FDE2B8" />
      {/* Stepping Stone Terraces */}
      <rect x="30" y="256" width="90" height="104" rx="18" fill="#6BB83B" />
      <rect x="106" y="206" width="90" height="154" rx="18" fill="#5CA62B" />
      <rect x="182" y="148" width="90" height="212" rx="18" fill="#4B9221" />
      {/* Summit Flag */}
      <rect x="223" y="84" width="7" height="68" rx="3.5" fill="#FFFFFF" />
      <path d="M230 86 L276 101 L230 118 Z" fill="#F5B731" />
      {/* Floating Check Badges */}
      <circle cx="74" cy="222" r="20" fill="#FFFFFF" />
      <path d="M66 222 L72 228 L83 216" stroke="#5CA62B" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="151" cy="172" r="20" fill="#FFFFFF" />
      <path d="M143 172 L149 178 L160 166" stroke="#5CA62B" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/**
 * Clean Stationery / Desk Accent Illustrations next to Golden Phones (Zero animals)
 */
export function ZigZagSideIllustration({ variant }: { variant: 'tasks' | 'shifts' }) {
  if (variant === 'tasks') {
    return (
      <svg
        width="168"
        height="168"
        viewBox="0 0 180 180"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="sb-side-illustration"
        aria-hidden="true"
      >
        <ellipse cx="90" cy="154" rx="70" ry="16" fill="#6BB83B" opacity="0.22" />
        {/* Warm Desk Lamp / Notepad */}
        <rect x="34" y="46" width="94" height="106" rx="20" fill="#E9F3E6" />
        <rect x="44" y="38" width="94" height="106" rx="20" fill="#FFFFFF" />
        <rect x="60" y="62" width="62" height="12" rx="6" fill="#2EA7E0" opacity="0.3" />
        <rect x="60" y="86" width="50" height="12" rx="6" fill="#5CA62B" opacity="0.35" />
        <rect x="60" y="110" width="56" height="12" rx="6" fill="#F5B731" opacity="0.45" />
        <circle cx="134" cy="46" r="24" fill="#F5B731" />
        <path d="M124 46 L131 53 L145 39" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  return (
    <svg
      width="168"
      height="168"
      viewBox="0 0 180 180"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="sb-side-illustration"
      aria-hidden="true"
    >
      <ellipse cx="90" cy="154" rx="70" ry="16" fill="#6BB83B" opacity="0.22" />
      {/* Golden Timecard & Clock */}
      <circle cx="88" cy="86" r="54" fill="#FFF3D1" />
      <circle cx="88" cy="86" r="40" fill="#F5B731" />
      <circle cx="88" cy="86" r="29" fill="#FFFFFF" />
      <path d="M88 67 V86 L102 94" stroke="#5CA62B" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="108" y="114" width="56" height="28" rx="14" fill="#5CA62B" />
      <rect x="120" y="124" width="32" height="8" rx="4" fill="#FFFFFF" />
    </svg>
  );
}

/**
 * Clean Floating Stationery & Mini-Chart Illustration for Hero Card Top-Right Corner (No animals)
 */
export function HeroCardCornerArt() {
  return (
    <svg
      width="98"
      height="98"
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="sb-hero-corner-art"
      aria-hidden="true"
    >
      {/* Mini Notebook Card */}
      <rect x="20" y="24" width="76" height="80" rx="20" transform="rotate(8 58 64)" fill="#E9F3E6" />
      <rect x="26" y="18" width="74" height="78" rx="18" transform="rotate(8 63 57)" fill="#FFFFFF" />
      {/* Mini Progress Bars */}
      <rect x="42" y="38" width="40" height="8" rx="4" transform="rotate(8 62 42)" fill="#2EA7E0" opacity="0.35" />
      <rect x="40" y="53" width="32" height="8" rx="4" transform="rotate(8 56 57)" fill="#5CA62B" opacity="0.5" />
      {/* Golden Bell / Clock Circle */}
      <circle cx="88" cy="28" r="21" fill="#F5B731" />
      <path d="M88 18 V28 L95 32" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      {/* Floating Green Check */}
      <circle cx="30" cy="84" r="15" fill="#5CA62B" />
      <path d="M24 84 L28.5 88.5 L36.5 79.5" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/**
 * Subtle Fixed Ambient Meadow Hills at bottom of Workspace (#app)
 */
export function WorkspaceAmbientMeadow() {
  return (
    <div className="workspace-ambient-hills" aria-hidden="true">
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 1440 150"
        preserveAspectRatio="none"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M0,90 C280,35 580,125 920,65 C1150,25 1320,60 1440,80 L1440,150 L0,150 Z"
          fill="#5CA62B"
        />
        <path
          d="M0,115 C380,75 760,140 1140,95 C1280,78 1380,95 1440,108 L1440,150 L0,150 Z"
          fill="#2EA7E0"
          opacity="0.35"
        />
      </svg>
    </div>
  );
}
