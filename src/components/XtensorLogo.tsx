interface XtensorLogoProps {
  compact?: boolean;
  className?: string;
}

export function XtensorMark({size = 20}: {size?: number}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      {/* Left chevron pointing right (royal cobalt blue) */}
      <path
        d="M5 7L19 20L5 33L9.5 37.2L26.5 20L9.5 2.8L5 7Z"
        fill="#163bbf"
      />
      {/* Right chevron pointing left (midnight navy) */}
      <path
        d="M35 7L21 20L35 33L30.5 37.2L13.5 20L30.5 2.8L35 7Z"
        fill="#0a0e1a"
        fillOpacity="0.96"
      />
      {/* Crisp overlapping apex facet matching uploaded mark */}
      <path d="M16.5 20L20 16.5L23.5 20L20 23.5L16.5 20Z" fill="#0a0e1a" />
    </svg>
  );
}

export function XtensorLogo({compact = false, className = ''}: XtensorLogoProps) {
  return (
    <span className={`inline-flex items-center gap-2 select-none ${className}`}>
      <XtensorMark size={compact ? 18 : 22} />
      <span
        className={`font-display font-bold tracking-[-0.035em] text-[#0a0e1a] leading-none ${
          compact ? 'text-[15px] sm:text-[16px]' : 'text-[17px] sm:text-[19px]'
        }`}
      >
        Xtensor
      </span>
    </span>
  );
}
