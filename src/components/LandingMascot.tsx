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
 * Full-Saturation Panoramic Sky, Island Bay, Cottage & Human Explorers (1:1 Funfluent Hero composition, zero animals)
 */
export function HeroPanoramaArt() {
  return (
    <svg
      className="sb-hero-bg-art"
      viewBox="0 0 1440 760"
      preserveAspectRatio="xMidYMax slice"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="heroSkyFull" x1="720" y1="0" x2="720" y2="560" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#26A2DC" />
          <stop offset="52%" stopColor="#8FD8F8" />
          <stop offset="100%" stopColor="#FDE2B8" />
        </linearGradient>
        <linearGradient id="bayWater" x1="720" y1="470" x2="720" y2="700" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#65C5EB" />
          <stop offset="100%" stopColor="#2C99C9" />
        </linearGradient>
        <linearGradient id="cliffGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#E69A64" />
          <stop offset="100%" stopColor="#B86B43" />
        </linearGradient>
      </defs>

      {/* Rich Vibrant Sky */}
      <rect width="1440" height="760" fill="url(#heroSkyFull)" />

      {/* Warm Horizon Sun Glow */}
      <circle cx="720" cy="480" r="310" fill="#FFECC8" opacity="0.45" />

      {/* Soft Fluffy Clouds */}
      <g fill="#FFFFFF" opacity="0.72">
        <ellipse cx="180" cy="470" rx="140" ry="40" />
        <ellipse cx="260" cy="450" rx="90" ry="34" />
        <ellipse cx="1220" cy="240" rx="135" ry="34" />
        <ellipse cx="1150" cy="222" rx="75" ry="26" />
        <ellipse cx="1310" cy="445" rx="110" ry="32" />
      </g>

      {/* Distant Islands */}
      <path d="M510 495 Q575 450 655 495 Z" fill="#82C26E" opacity="0.75" />
      <path d="M770 495 Q850 442 935 495 Z" fill="#70B65B" opacity="0.78" />

      {/* Turquoise Bay */}
      <path d="M0 495 L1440 495 L1440 760 L0 760 Z" fill="url(#bayWater)" />
      {/* Gentle Water Shimmer Lines */}
      <path d="M360 545 H460 M620 570 H740 M500 615 H610" stroke="#A7E3FA" strokeWidth="4" strokeLinecap="round" opacity="0.65" />

      {/* Left Green Cliff & Peninsula */}
      <path d="M0 455 Q190 420 340 500 L315 620 L0 650 Z" fill="url(#cliffGrad)" />
      <path d="M0 445 Q195 405 355 495 Q220 520 0 500 Z" fill="#5CA62B" />
      <path d="M0 530 Q140 500 280 580 L240 710 L0 710 Z" fill="#3C821E" />

      {/* Right Lush Rolling Hill + Winding Path + Cozy Cottage */}
      <path d="M780 515 Q1020 430 1440 475 L1440 760 L740 760 Z" fill="#6BB83B" />
      <path d="M840 575 Q1110 505 1440 555 L1440 760 L800 760 Z" fill="#4E9A25" />
      {/* Winding Path */}
      <path d="M980 710 C1020 630, 1140 605, 1190 540 L1225 540 C1185 615, 1085 645, 1055 710 Z" fill="#F2D7AA" />
      {/* Cozy Sunlit Cottage */}
      <rect x="1155" y="458" width="94" height="68" rx="6" fill="#FFF4DE" />
      <path d="M1143 464 L1202 418 L1261 464 Z" fill="#E8724B" />
      <rect x="1190" y="486" width="24" height="40" rx="4" fill="#C97D49" />
      <rect x="1166" y="476" width="16" height="16" rx="3" fill="#8FD8F8" />
      {/* Trees */}
      <circle cx="1290" cy="465" r="32" fill="#45821D" />
      <circle cx="1330" cy="482" r="24" fill="#5CA62B" />
      <rect x="1286" y="492" width="8" height="30" fill="#8C5832" />

      {/* Tiny Sailboat in Bay */}
      <path d="M670 538 L712 538 L704 552 L678 552 Z" fill="#D97C4A" />
      <path d="M691 498 L691 536 L716 530 Z" fill="#FFFFFF" />
      <path d="M689 504 L689 536 L671 532 Z" fill="#F5B731" />

      {/* Wind Ribbons in Upper-Right Sky */}
      <path
        d="M830 330 C960 280, 1120 320, 1340 205"
        stroke="#FFFFFF"
        strokeWidth="12"
        strokeLinecap="round"
        opacity="0.32"
      />
      <path
        d="M880 220 C1020 185, 1170 215, 1360 120"
        stroke="#FFFFFF"
        strokeWidth="8"
        strokeLinecap="round"
        opacity="0.25"
      />

      {/* Human Explorer #1 (Soaring with Yellow Cap, Backpack & Notepad — Zero Animals) */}
      <g transform="translate(945, 225) rotate(-8)">
        {/* Backpack */}
        <rect x="66" y="34" width="38" height="54" rx="14" fill="#F5B731" />
        {/* Legs */}
        <path d="M52 104 L74 146 L90 140 L72 98 Z" fill="#2A4C6E" />
        <path d="M32 106 L44 152 L60 148 L50 102 Z" fill="#355E87" />
        <ellipse cx="86" cy="146" rx="11" ry="6" fill="#7A4928" />
        <ellipse cx="56" cy="153" rx="11" ry="6" fill="#7A4928" />
        {/* Jacket Body */}
        <rect x="26" y="38" width="52" height="68" rx="20" fill="#2E86DE" />
        <rect x="44" y="42" width="16" height="62" rx="6" fill="#FFF3D1" />
        {/* Raised Waving Arm */}
        <path d="M70 46 L112 10 L124 22 L84 60 Z" fill="#2E86DE" />
        <circle cx="118" cy="14" r="9" fill="#FFCAA6" />
        {/* Arm Holding Yellow Notepad */}
        <path d="M28 52 L-10 74 L-2 88 L36 68 Z" fill="#2E86DE" />
        <circle cx="-8" cy="80" r="8" fill="#FFCAA6" />
        <rect x="-32" y="50" width="30" height="38" rx="6" transform="rotate(-14 -17 69)" fill="#FDE2B8" />
        <rect x="-26" y="58" width="18" height="4" rx="2" transform="rotate(-14 -17 60)" fill="#5CA62B" />
        <rect x="-24" y="68" width="14" height="4" rx="2" transform="rotate(-14 -17 70)" fill="#2EA7E0" />
        {/* Head & Happy Face */}
        <circle cx="48" cy="16" r="27" fill="#FFCAA6" />
        <path d="M22 10 C22 -14, 72 -14, 75 10 C64 2, 34 2, 22 10 Z" fill="#5A3825" />
        {/* Yellow Cap */}
        <path d="M18 6 C22 -16, 72 -16, 74 6 Z" fill="#F5B731" />
        <path d="M10 6 Q32 -2 54 6 Z" fill="#E59A1A" />
        <circle cx="40" cy="16" r="3.4" fill="#1E2B33" />
        <circle cx="57" cy="16" r="3.4" fill="#1E2B33" />
        <path d="M44 25 Q50 32 57 25" stroke="#C94A38" strokeWidth="3.2" strokeLinecap="round" fill="none" />
      </g>

      {/* Human Explorer #2 (Riding White Paper-Plane Glider in Upper-Right Sky) */}
      <g transform="translate(1150, 95)">
        {/* Rider */}
        <circle cx="96" cy="24" r="18" fill="#FFCAA6" />
        <path d="M78 20 C80 2, 114 2, 114 20 Z" fill="#4A2E1B" />
        <circle cx="90" cy="24" r="2.5" fill="#1E2B33" />
        <circle cx="102" cy="24" r="2.5" fill="#1E2B33" />
        <path d="M92 31 Q96 36 101 31" stroke="#C94A38" strokeWidth="2.4" strokeLinecap="round" fill="none" />
        <rect x="82" y="40" width="28" height="32" rx="10" fill="#FFFFFF" />
        <path d="M84 44 L60 22 L68 14 L92 36 Z" fill="#FFFFFF" />
        <circle cx="62" cy="17" r="6" fill="#FFCAA6" />
        {/* Paper Plane Glider */}
        <path d="M10 82 L175 26 L138 96 L84 82 Z" fill="#FFFFFF" />
        <path d="M10 82 L175 26 L98 86 Z" fill="#DCEEF7" />
        <path d="M84 82 L138 96 L98 86 Z" fill="#B5D9EB" />
      </g>
    </svg>
  );
}

/**
 * Full-Saturation Rolling Green Meadow & Sky for Closing CTA + Footer (Zero animals)
 */
export function FooterMeadowArt() {
  return (
    <svg
      className="sb-closing-art"
      viewBox="0 0 1440 520"
      preserveAspectRatio="xMidYMax slice"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="footerSky" x1="720" y1="0" x2="720" y2="340" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#38B0E6" />
          <stop offset="65%" stopColor="#94DDFB" />
          <stop offset="100%" stopColor="#EAF7FD" />
        </linearGradient>
      </defs>

      <rect width="1440" height="520" fill="url(#footerSky)" />

      {/* Edge Clouds keeping center sky clean for CTA */}
      <g fill="#FFFFFF" opacity="0.78">
        <ellipse cx="140" cy="120" rx="110" ry="30" />
        <ellipse cx="200" cy="108" rx="68" ry="24" />
        <ellipse cx="1310" cy="130" rx="115" ry="32" />
        <ellipse cx="1245" cy="116" rx="70" ry="24" />
      </g>

      {/* Rolling Green Hills */}
      <path d="M0 320 Q360 250 740 315 T1440 285 L1440 520 L0 520 Z" fill="#7AC646" />
      <path d="M0 370 Q420 315 860 375 T1440 345 L1440 520 L0 520 Z" fill="#5CA62B" />
      <path d="M0 425 Q520 385 1020 425 T1440 400 L1440 520 L0 520 Z" fill="#468A1E" />

      {/* Trees on far edges */}
      <circle cx="90" cy="300" r="36" fill="#4B9221" />
      <circle cx="135" cy="316" r="28" fill="#5CA62B" />
      <circle cx="1350" cy="288" r="38" fill="#4B9221" />
      <circle cx="1305" cy="308" r="28" fill="#5CA62B" />

      {/* Left Hillside Young Character Walking & Waving */}
      <g transform="translate(225, 290)">
        <rect x="14" y="42" width="22" height="36" rx="8" fill="#F5B731" />
        <path d="M26 92 L12 138 L26 142 L38 96 Z" fill="#2A4C6E" />
        <path d="M40 92 L54 138 L40 142 L28 96 Z" fill="#355E87" />
        <rect x="20" y="40" width="34" height="54" rx="14" fill="#2EA7E0" />
        <path d="M50 48 L78 24 L86 34 L58 58 Z" fill="#2EA7E0" />
        <circle cx="82" cy="28" r="7" fill="#FFCAA6" />
        <circle cx="38" cy="22" r="20" fill="#FFCAA6" />
        <path d="M18 16 C22 -2, 56 -2, 58 16 Z" fill="#F5B731" />
        <circle cx="33" cy="22" r="2.6" fill="#1E2B33" />
        <circle cx="46" cy="22" r="2.6" fill="#1E2B33" />
        <path d="M35 30 Q40 35 46 30" stroke="#C94A38" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      </g>

      {/* Right Hillside Young Character Waving */}
      <g transform="translate(1110, 295)">
        <rect x="38" y="42" width="20" height="34" rx="8" fill="#2EA7E0" />
        <path d="M26 92 L16 138 L30 140 L38 96 Z" fill="#2A4C6E" />
        <path d="M40 92 L52 138 L38 140 L30 96 Z" fill="#355E87" />
        <rect x="20" y="40" width="34" height="54" rx="14" fill="#E8724B" />
        <path d="M22 48 L-4 24 L4 14 L30 40 Z" fill="#E8724B" />
        <circle cx="-1" cy="18" r="7" fill="#FFCAA6" />
        <circle cx="37" cy="22" r="20" fill="#FFCAA6" />
        <path d="M17 18 C20 -2, 54 -2, 57 18 C48 12, 26 12, 17 18 Z" fill="#4A2E1B" />
        <circle cx="31" cy="22" r="2.6" fill="#1E2B33" />
        <circle cx="43" cy="22" r="2.6" fill="#1E2B33" />
        <path d="M33 30 Q37 35 42 30" stroke="#C94A38" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      </g>

      {/* Corner Wildflowers */}
      <circle cx="80" cy="465" r="7" fill="#F5B731" />
      <circle cx="115" cy="482" r="6" fill="#FFFFFF" />
      <circle cx="150" cy="458" r="7" fill="#FF8A75" />
      <circle cx="1310" cy="472" r="7" fill="#F5B731" />
      <circle cx="1355" cy="455" r="6" fill="#FFFFFF" />
    </svg>
  );
}

/**
 * Cheerful Student Sitting Cross-Legged on Green Grass Reading Notebook (Zero animals)
 */
export function CharStudyArt() {
  return (
    <svg
      width="176"
      height="176"
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="sb-side-character"
      aria-hidden="true"
    >
      {/* Neat Green Grass Patch */}
      <ellipse cx="100" cy="170" rx="74" ry="16" fill="#68B836" />
      <circle cx="52" cy="168" r="4" fill="#F5B731" />
      <circle cx="148" cy="172" r="4" fill="#FFFFFF" />

      {/* Backpack behind */}
      <rect x="44" y="84" width="32" height="54" rx="14" fill="#F5B731" />
      {/* Crossed Legs */}
      <ellipse cx="100" cy="156" rx="46" ry="15" fill="#2A4C6E" />
      <ellipse cx="64" cy="158" rx="14" ry="8" fill="#7A4928" />
      <ellipse cx="136" cy="158" rx="14" ry="8" fill="#7A4928" />
      {/* Hoodie Body */}
      <rect x="68" y="82" width="64" height="68" rx="24" fill="#F5B731" />
      {/* Headphones around neck */}
      <path d="M76 86 C86 102, 114 102, 124 86" stroke="#2EA7E0" strokeWidth="8" strokeLinecap="round" fill="none" />
      <rect x="70" y="80" width="12" height="18" rx="6" fill="#1E2B33" />
      <rect x="118" y="80" width="12" height="18" rx="6" fill="#1E2B33" />
      {/* Open Notebook in hands */}
      <rect x="74" y="106" width="52" height="36" rx="8" fill="#FFFFFF" />
      <line x1="100" y1="106" x2="100" y2="142" stroke="#D5E0E6" strokeWidth="2.5" />
      <rect x="80" y="116" width="14" height="4" rx="2" fill="#5CA62B" />
      <rect x="106" y="116" width="14" height="4" rx="2" fill="#2EA7E0" />
      <rect x="80" y="125" width="12" height="4" rx="2" fill="#DCE7DF" />
      <rect x="106" y="125" width="12" height="4" rx="2" fill="#DCE7DF" />
      {/* Head & Smiling Face */}
      <circle cx="100" cy="56" r="28" fill="#FFCAA6" />
      <path d="M72 50 C74 20, 126 20, 128 50 C116 40, 84 40, 72 50 Z" fill="#5A3825" />
      <circle cx="90" cy="56" r="3.4" fill="#1E2B33" />
      <circle cx="110" cy="56" r="3.4" fill="#1E2B33" />
      <path d="M94 66 Q100 72 106 66" stroke="#C94A38" strokeWidth="3" strokeLinecap="round" fill="none" />
    </svg>
  );
}

/**
 * Rich 2D Flat Vector Art for Card 1 & Card 4 (Zero owls/animals), while Card 2 & Card 3 use generated raster art
 */
export function Card1StudyBalconyArt() {
  return (
    <svg viewBox="0 0 300 360" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: '100%', display: 'block' }}>
      <defs>
        <linearGradient id="c1SkyFull" x1="150" y1="0" x2="150" y2="360" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#2EA7E0" />
          <stop offset="55%" stopColor="#9CE0FA" />
          <stop offset="100%" stopColor="#FDE2B8" />
        </linearGradient>
      </defs>
      <rect width="300" height="360" fill="url(#c1SkyFull)" />
      <ellipse cx="75" cy="70" rx="52" ry="18" fill="#FFFFFF" opacity="0.65" />
      <path d="M0 215 Q110 175 215 210 T300 195 L300 360 L0 360 Z" fill="#7AC646" />
      <path d="M0 250 Q150 220 300 255 L300 360 L0 360 Z" fill="#5CA62B" />
      {/* Warm Wooden Balcony Desk */}
      <rect x="0" y="268" width="300" height="92" fill="#D89252" />
      <rect x="0" y="268" width="300" height="14" fill="#EBA96B" />
      {/* Open Notebook & Mug */}
      <rect x="44" y="238" width="130" height="62" rx="12" fill="#FFFFFF" />
      <line x1="109" y1="238" x2="109" y2="300" stroke="#DCE5EA" strokeWidth="3" />
      <rect x="58" y="254" width="38" height="6" rx="3" fill="#5CA62B" />
      <rect x="58" y="266" width="30" height="6" rx="3" fill="#2EA7E0" opacity="0.5" />
      <rect x="122" y="254" width="38" height="6" rx="3" fill="#F5B731" />
      <rect x="208" y="242" width="40" height="44" rx="10" fill="#FFFDF8" />
      <path d="M248 252 C262 252, 262 274, 248 274" stroke="#FFFDF8" strokeWidth="6" strokeLinecap="round" fill="none" />
      {/* Floating Checklist + Golden Bell */}
      <rect x="66" y="102" width="150" height="114" rx="18" fill="#FFFFFF" />
      <rect x="84" y="122" width="20" height="20" rx="6" fill="#5CA62B" />
      <path d="M89 132 L93 136 L100 128" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="114" y="127" width="84" height="10" rx="5" fill="#DCE7DF" />
      <rect x="84" y="152" width="20" height="20" rx="6" fill="#FFE8E2" />
      <rect x="114" y="157" width="74" height="10" rx="5" fill="#F5D3CA" />
      <rect x="84" y="182" width="20" height="20" rx="6" fill="#FFF3D1" />
      <rect x="114" y="187" width="80" height="10" rx="5" fill="#F2E2B6" />
      <circle cx="218" cy="100" r="28" fill="#F5B731" />
      <path d="M218 85 C211 85 206 90 206 97 L206 106 L201 111 L235 111 L230 106 L230 97 C230 90 225 85 218 85 Z" fill="#FFFFFF" />
      <circle cx="218" cy="115" r="3.5" fill="#FFFFFF" />
    </svg>
  );
}

export function Card4SummitArt() {
  return (
    <svg viewBox="0 0 300 360" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: '100%', display: 'block' }}>
      <defs>
        <linearGradient id="c4SkyFull" x1="150" y1="0" x2="150" y2="360" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#2EA7E0" />
          <stop offset="68%" stopColor="#9CE0FA" />
          <stop offset="100%" stopColor="#FDE2B8" />
        </linearGradient>
      </defs>
      <rect width="300" height="360" fill="url(#c4SkyFull)" />
      <circle cx="64" cy="70" r="32" fill="#FFECC8" />
      <ellipse cx="230" cy="78" rx="48" ry="16" fill="#FFFFFF" opacity="0.65" />
      {/* Grassy Stepping-Stone Terraces */}
      <rect x="24" y="256" width="90" height="104" rx="16" fill="#A87449" />
      <rect x="24" y="250" width="90" height="22" rx="11" fill="#6BB83B" />
      <rect x="104" y="204" width="90" height="156" rx="16" fill="#9A683F" />
      <rect x="104" y="198" width="90" height="22" rx="11" fill="#5CA62B" />
      <rect x="184" y="148" width="92" height="212" rx="16" fill="#8C5D36" />
      <rect x="184" y="142" width="92" height="22" rx="11" fill="#4B9221" />
      {/* Summit Flag */}
      <rect x="226" y="76" width="7" height="70" rx="3.5" fill="#FFFFFF" />
      <path d="M233 78 L278 94 L233 110 Z" fill="#F5B731" />
      {/* Climbing Young Achiever */}
      <g transform="translate(110, 118)">
        <rect x="6" y="30" width="16" height="28" rx="6" fill="#2EA7E0" />
        <path d="M20 66 L10 92 L22 94 L30 68 Z" fill="#2A4C6E" />
        <path d="M32 66 L44 86 L34 90 L24 68 Z" fill="#355E87" />
        <rect x="14" y="28" width="26" height="42" rx="11" fill="#F5B731" />
        <circle cx="27" cy="14" r="16" fill="#FFCAA6" />
        <path d="M11 12 C13 -4, 41 -4, 43 12 Z" fill="#5A3825" />
        <circle cx="23" cy="14" r="2.2" fill="#1E2B33" />
        <circle cx="32" cy="14" r="2.2" fill="#1E2B33" />
        <path d="M24 20 Q28 24 32 20" stroke="#C94A38" strokeWidth="2.2" strokeLinecap="round" fill="none" />
      </g>
    </svg>
  );
}

/**
 * Organic Scalloped Cloud / Rolling Hill Wave Divider
 */
export function HeroScallopWave({ fill = '#F2F2EF' }: { fill?: string }) {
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
