export const RajHomePulseLogo = ({ width = "200", height = "200" }) => {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 300 300"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Black Background */}
      <rect width="300" height="300" fill="#1a1a1a" />

      {/* Gold Border Rectangle */}
      <rect
        x="40"
        y="80"
        width="220"
        height="100"
        fill="none"
        stroke="#d4af37"
        strokeWidth="3"
      />

      {/* Top and Bottom border connectors */}
      <line x1="40" y1="85" x2="80" y2="85" stroke="#d4af37" strokeWidth="2" />
      <line x1="220" y1="85" x2="260" y2="85" stroke="#d4af37" strokeWidth="2" />
      <line x1="40" y1="175" x2="80" y2="175" stroke="#d4af37" strokeWidth="2" />
      <line x1="220" y1="175" x2="260" y2="175" stroke="#d4af37" strokeWidth="2" />

      {/* Tools Icon */}
      <g transform="translate(150, 45)">
        {/* Hammer */}
        <rect
          x="-15"
          y="-8"
          width="12"
          height="20"
          fill="none"
          stroke="#d4af37"
          strokeWidth="1.5"
          rx="2"
        />
        <rect
          x="-12"
          y="-12"
          width="8"
          height="6"
          fill="none"
          stroke="#d4af37"
          strokeWidth="1.5"
        />

        {/* Wrench */}
        <circle cx="8" cy="-4" r="6" fill="none" stroke="#d4af37" strokeWidth="1.5" />
        <line x1="12" y1="-4" x2="20" y2="8" stroke="#d4af37" strokeWidth="1.5" />
      </g>

      {/* Main Text: RAJ HOMEPULSE */}
      <text
        x="150"
        y="140"
        fontSize="24"
        fontWeight="bold"
        fill="#d4af37"
        textAnchor="middle"
        fontFamily="Arial, sans-serif"
        letterSpacing="2"
      >
        RAJ HOMEPULSE
      </text>

      {/* Tagline: SMART SERVICE FOR MODERN LIVES */}
      <text
        x="150"
        y="220"
        fontSize="12"
        fill="#d4af37"
        textAnchor="middle"
        fontFamily="Arial, sans-serif"
        letterSpacing="1"
      >
        SMART SERVICE FOR MODERN LIVES
      </text>
    </svg>
  );
};

export default RajHomePulseLogo;
