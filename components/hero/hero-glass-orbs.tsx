export function HeroGlassOrbs() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 900"
      preserveAspectRatio="xMidYMid slice"
      className="pointer-events-none absolute inset-0 z-[2] h-full w-full opacity-60"
    >
      <defs>
        {/* Left frosted sphere fill — bright luminous inner wash fading smoothly to the left rim */}
        <radialGradient id="ntOrbLeftFill" cx="56%" cy="38%" r="65%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.44" />
          <stop offset="68%" stopColor="#EEF2FE" stopOpacity="0.22" />
          <stop offset="94%" stopColor="#CBD8FD" stopOpacity="0.20" />
          <stop offset="100%" stopColor="#B8CBFC" stopOpacity="0.26" />
        </radialGradient>
        {/* Fade the right side of the left ring out cleanly so no line crosses behind "Tone" */}
        <linearGradient
          id="ntOrbLeftStroke"
          x1="0%"
          y1="30%"
          x2="72%"
          y2="55%"
        >
          <stop offset="0%" stopColor="#4169E1" stopOpacity="0.28" />
          <stop offset="46%" stopColor="#26408B" stopOpacity="0.20" />
          <stop offset="76%" stopColor="#4169E1" stopOpacity="0.06" />
          <stop offset="100%" stopColor="#4169E1" stopOpacity="0" />
        </linearGradient>

        {/* Upper-right frosted sphere fill */}
        <radialGradient id="ntOrbRightTopFill" cx="35%" cy="46%" r="70%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.34" />
          <stop offset="62%" stopColor="#E4ECFE" stopOpacity="0.20" />
          <stop offset="94%" stopColor="#C1D2FD" stopOpacity="0.26" />
          <stop offset="100%" stopColor="#AFC4FC" stopOpacity="0.34" />
        </radialGradient>
        <linearGradient
          id="ntOrbRightTopStroke"
          x1="0%"
          y1="0%"
          x2="100%"
          y2="90%"
        >
          <stop offset="0%" stopColor="#1E3068" stopOpacity="0.30" />
          <stop offset="55%" stopColor="#4169E1" stopOpacity="0.26" />
          <stop offset="100%" stopColor="#4169E1" stopOpacity="0.10" />
        </linearGradient>

        {/* Lower-right orbital lens fill & stroke */}
        <radialGradient id="ntOrbRightBotFill" cx="28%" cy="30%" r="75%">
          <stop offset="0%" stopColor="#C4D5FD" stopOpacity="0.26" />
          <stop offset="55%" stopColor="#DDE6FE" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </radialGradient>
        <linearGradient
          id="ntOrbRightBotStroke"
          x1="100%"
          y1="0%"
          x2="10%"
          y2="80%"
        >
          <stop offset="0%" stopColor="#4169E1" stopOpacity="0.34" />
          <stop offset="55%" stopColor="#4169E1" stopOpacity="0.20" />
          <stop offset="100%" stopColor="#4169E1" stopOpacity="0.02" />
        </linearGradient>

        {/* Subtle wide inner highlight arc on left curve */}
        <linearGradient id="ntGlassSheen" x1="0%" y1="0%" x2="55%" y2="85%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.58" />
          <stop offset="50%" stopColor="#DDE6FE" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>

        {/* Smooth bottom fade mask so lower orbital curves never clip flat against the next section */}
        <linearGradient id="ntHeroOrbsFadeGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="1" />
          <stop offset="72%" stopColor="#FFFFFF" stopOpacity="1" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>
        <mask id="ntHeroOrbsBottomMask">
          <rect x="0" y="0" width="1440" height="900" fill="url(#ntHeroOrbsFadeGrad)" />
        </mask>
      </defs>

      <g mask="url(#ntHeroOrbsBottomMask)">

      {/* Left sweeping glass orb */}
      <circle
        cx="468"
        cy="132"
        r="308"
        fill="url(#ntOrbLeftFill)"
        stroke="url(#ntOrbLeftStroke)"
        strokeWidth="1.25"
      />

      {/* Delicate outer sheen halo echoing the left lens */}
      <circle
        cx="468"
        cy="132"
        r="352"
        fill="none"
        stroke="url(#ntGlassSheen)"
        strokeWidth="2.5"
      />

      {/* Upper-right sweeping glass orb */}
      <circle
        cx="1386"
        cy="168"
        r="282"
        fill="url(#ntOrbRightTopFill)"
        stroke="url(#ntOrbRightTopStroke)"
        strokeWidth="1.2"
      />

      {/* Lower-right overlapping sweeping orbital arc */}
      <circle
        cx="1518"
        cy="686"
        r="392"
        fill="url(#ntOrbRightBotFill)"
        stroke="url(#ntOrbRightBotStroke)"
        strokeWidth="1.25"
      />
      </g>
    </svg>
  );
}
