interface MascotProps {
  size?: number;
}

/**
 * Lineless 2D Flat Vector Mascot (No black/brown strokes — matches Vibrant Storybook style)
 */
export function TichTacMascot({ size = 40 }: MascotProps) {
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
        <linearGradient id="mascotBg" x1="0" y1="0" x2="120" y2="120" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#2EA7E0" />
          <stop offset="100%" stopColor="#5CA62B" />
        </linearGradient>
      </defs>
      <rect x="6" y="6" width="108" height="108" rx="30" fill="url(#mascotBg)" />
      <ellipse cx="60" cy="66" rx="36" ry="34" fill="#FFFFFF" />
      <path d="M28 42 L20 22 L42 32 Z" fill="#F5B731" />
      <path d="M92 42 L100 22 L78 32 Z" fill="#F5B731" />
      <circle cx="45" cy="57" r="9.5" fill="#1E2B33" />
      <circle cx="75" cy="57" r="9.5" fill="#1E2B33" />
      <circle cx="42.5" cy="53.5" r="3.4" fill="#FFFFFF" />
      <circle cx="72.5" cy="53.5" r="3.4" fill="#FFFFFF" />
      <ellipse cx="32" cy="66" rx="5" ry="3.2" fill="#FF9E8A" />
      <ellipse cx="88" cy="66" rx="5" ry="3.2" fill="#FF9E8A" />
      <path d="M55 62 L65 62 L60 70 Z" fill="#F5B731" />
      <rect x="40" y="75" width="40" height="18" rx="9" fill="#5CA62B" />
      <path
        d="M51 84 L57.5 89.5 L70 79"
        stroke="#FFFFFF"
        strokeWidth="4.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Organic Scalloped Cloud / Rolling Hill Wave Divider (like Funfluent Hero bottom)
 */
export function HeroScallopWave({ fill = '#F7F8F6' }: { fill?: string }) {
  return (
    <div className="sb-wave-bottom" aria-hidden="true">
      <svg viewBox="0 0 1440 110" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
        <path
          d="M0,74 C95,38 190,42 285,72 C380,32 490,26 595,66 C695,20 815,18 920,64 C1020,28 1130,30 1230,68 C1310,40 1385,44 1440,66 L1440,110 L0,110 Z"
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
        viewBox="0 0 1440 68"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ transform: flip ? 'scaleX(-1)' : undefined }}
      >
        <path
          d="M0,26 C240,68 480,0 720,30 C960,60 1200,8 1440,34 L1440,68 L0,68 Z"
          fill={bottomFill}
        />
      </svg>
    </div>
  );
}

/**
 * Subtle Geometric Arcs & Compass Lines behind Section 2 (4 Tilted Showcase Cards)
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
        stroke="rgba(30, 43, 51, 0.07)"
        strokeWidth="1.5"
      />
      <circle cx="600" cy="600" r="520" stroke="rgba(30, 43, 51, 0.06)" strokeWidth="1.2" />
      <circle cx="600" cy="600" r="370" stroke="rgba(30, 43, 51, 0.06)" strokeWidth="1.2" />
      <line x1="600" y1="40" x2="600" y2="600" stroke="rgba(30, 43, 51, 0.05)" strokeWidth="1.2" />
      <line x1="120" y1="120" x2="600" y2="600" stroke="rgba(30, 43, 51, 0.05)" strokeWidth="1.2" />
      <line x1="1080" y1="120" x2="600" y2="600" stroke="rgba(30, 43, 51, 0.05)" strokeWidth="1.2" />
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
