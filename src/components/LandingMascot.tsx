interface MascotProps {
  size?: number;
}

export function TichTacMascot({ size = 44 }: MascotProps) {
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
      <rect x="6" y="10" width="108" height="104" rx="28" fill="#2f9e66" stroke="#4d3b2c" strokeWidth="5" />
      <rect x="32" y="4" width="12" height="18" rx="6" fill="#fbe5a2" stroke="#4d3b2c" strokeWidth="4" />
      <rect x="54" y="4" width="12" height="18" rx="6" fill="#fbe5a2" stroke="#4d3b2c" strokeWidth="4" />
      <rect x="76" y="4" width="12" height="18" rx="6" fill="#fbe5a2" stroke="#4d3b2c" strokeWidth="4" />
      <rect x="19" y="24" width="82" height="75" rx="24" fill="#fffaf0" stroke="#4d3b2c" strokeWidth="4.5" />
      <path d="M23 35 L16 17 L36 24 Z" fill="#f5b041" stroke="#4d3b2c" strokeWidth="4" strokeLinejoin="round" />
      <path d="M97 35 L104 17 L84 24 Z" fill="#f5b041" stroke="#4d3b2c" strokeWidth="4" strokeLinejoin="round" />
      <circle cx="44" cy="54" r="10.5" fill="#2c2219" />
      <circle cx="76" cy="54" r="10.5" fill="#2c2219" />
      <circle cx="41" cy="50" r="3.6" fill="#ffffff" />
      <circle cx="73" cy="50" r="3.6" fill="#ffffff" />
      <ellipse cx="30" cy="64" rx="5.5" ry="3.5" fill="#f49d8a" />
      <ellipse cx="90" cy="64" rx="5.5" ry="3.5" fill="#f49d8a" />
      <path d="M55 59 L65 59 L60 67 Z" fill="#f5b041" stroke="#4d3b2c" strokeWidth="3" strokeLinejoin="round" />
      <path
        d="M47 81 L56 90 L75 72"
        stroke="#2f9e66"
        strokeWidth="7.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ScenicStudyBackdrop() {
  return (
    <div className="landing-scenic-bg" aria-hidden="true">
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 1440 760"
        preserveAspectRatio="xMidYMin slice"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="sunBeam" x1="160" y1="0" x2="760" y2="560" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#fbe5a2" stopOpacity="0.52" />
            <stop offset="100%" stopColor="#f6efe2" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="hillBack" x1="720" y1="440" x2="720" y2="760" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#e5eedb" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#f6efe2" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="hillFront" x1="720" y1="530" x2="720" y2="760" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#eadbc0" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#f6efe2" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Warm Morning Sunlight Diagonal Rays */}
        <polygon points="60,0 440,0 880,620 340,620" fill="url(#sunBeam)" />
        <polygon points="500,0 670,0 1080,580 860,580" fill="url(#sunBeam)" opacity="0.6" />

        {/* Soft Watercolor Paper Clouds */}
        <g opacity="0.45" fill="#fffaf0">
          <ellipse cx="230" cy="135" rx="95" ry="28" />
          <ellipse cx="275" cy="125" rx="58" ry="24" />
          <ellipse cx="1180" cy="160" rx="110" ry="30" />
          <ellipse cx="1130" cy="148" rx="64" ry="24" />
        </g>

        {/* Floating Paper Note Leaves in Sunlight */}
        <g opacity="0.38">
          <rect
            x="530"
            y="88"
            width="28"
            height="20"
            rx="5"
            transform="rotate(-18 530 88)"
            fill="#fbe5a2"
            stroke="#c89b28"
            strokeWidth="1.5"
          />
          <rect
            x="610"
            y="148"
            width="24"
            height="17"
            rx="4"
            transform="rotate(14 610 148)"
            fill="#ddf2e6"
            stroke="#2f9e66"
            strokeWidth="1.5"
          />
          <rect
            x="475"
            y="182"
            width="22"
            height="16"
            rx="4"
            transform="rotate(-8 475 182)"
            fill="#fad2c0"
            stroke="#bf684e"
            strokeWidth="1.5"
          />
        </g>

        {/* Soft Layered Horizon Hills */}
        <path
          d="M0 530 C 310 455, 620 575, 980 490 C 1200 440, 1340 480, 1440 510 L 1440 760 L 0 760 Z"
          fill="url(#hillBack)"
        />
        <path
          d="M0 600 C 360 545, 780 635, 1140 565 C 1290 535, 1385 560, 1440 580 L 1440 760 L 0 760 Z"
          fill="url(#hillFront)"
        />
      </svg>
    </div>
  );
}

export function CharmStarPin() {
  return (
    <svg width="38" height="38" viewBox="0 0 44 44" fill="none" aria-hidden="true">
      <circle cx="22" cy="22" r="18" fill="#fbe5a2" stroke="#4d3b2c" strokeWidth="2.6" />
      <path
        d="M22 10 L25.4 17.2 L33.2 18.2 L27.5 23.6 L28.9 31.4 L22 27.6 L15.1 31.4 L16.5 23.6 L10.8 18.2 L18.6 17.2 Z"
        fill="#f5b041"
        stroke="#4d3b2c"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function CharmClockBadge() {
  return (
    <svg width="38" height="38" viewBox="0 0 44 44" fill="none" aria-hidden="true">
      <circle cx="22" cy="22" r="18" fill="#fad2c0" stroke="#4d3b2c" strokeWidth="2.6" />
      <circle cx="22" cy="22" r="11.5" fill="#fffaf0" stroke="#4d3b2c" strokeWidth="2.2" />
      <path d="M22 15.5 V22 L26.5 24.8" stroke="#883a25" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

export function CharmCheckStamp() {
  return (
    <svg width="36" height="36" viewBox="0 0 44 44" fill="none" aria-hidden="true">
      <rect
        x="6"
        y="6"
        width="32"
        height="32"
        rx="11"
        transform="rotate(-8 22 22)"
        fill="#ddf2e6"
        stroke="#4d3b2c"
        strokeWidth="2.6"
      />
      <path
        d="M15 22.5 L20 27.5 L29.5 17.5"
        stroke="#19643e"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
