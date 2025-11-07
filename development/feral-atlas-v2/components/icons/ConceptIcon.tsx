interface ConceptIconProps {
  type: string;
  className?: string;
}

export function ConceptIcon({ type, className = "" }: ConceptIconProps) {
  const baseClasses = "w-full h-full";
  const classes = `${baseClasses} ${className}`;
  const strokeWidth = "1.5";

  switch (type) {
    case 'carbon':
      return (
        <svg viewBox="0 0 100 100" className={classes} fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Abstract molecular network */}
          <circle cx="50" cy="30" r="6" stroke="currentColor" strokeWidth={strokeWidth}/>
          <circle cx="30" cy="50" r="6" stroke="currentColor" strokeWidth={strokeWidth}/>
          <circle cx="70" cy="50" r="6" stroke="currentColor" strokeWidth={strokeWidth}/>
          <circle cx="50" cy="70" r="6" stroke="currentColor" strokeWidth={strokeWidth}/>
          <line x1="50" y1="36" x2="50" y2="64" stroke="currentColor" strokeWidth={strokeWidth} opacity="0.6"/>
          <line x1="36" y1="50" x2="64" y2="50" stroke="currentColor" strokeWidth={strokeWidth} opacity="0.6"/>
          <line x1="44" y1="35" x2="35" y2="45" stroke="currentColor" strokeWidth={strokeWidth} opacity="0.6"/>
          <line x1="56" y1="35" x2="65" y2="45" stroke="currentColor" strokeWidth={strokeWidth} opacity="0.6"/>
        </svg>
      );

    case 'extraction':
      return (
        <svg viewBox="0 0 100 100" className={classes} fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Abstract layers */}
          <path d="M 20 35 L 80 35" stroke="currentColor" strokeWidth={strokeWidth} opacity="0.3"/>
          <path d="M 20 50 L 80 50" stroke="currentColor" strokeWidth={strokeWidth} opacity="0.5"/>
          <path d="M 20 65 L 80 65" stroke="currentColor" strokeWidth={strokeWidth} opacity="0.7"/>
          {/* Downward penetration */}
          <line x1="50" y1="20" x2="50" y2="75" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          <path d="M 50 75 L 45 70 M 50 75 L 55 70" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        </svg>
      );

    case 'labor':
      return (
        <svg viewBox="0 0 100 100" className={classes} fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Abstract human form */}
          <circle cx="50" cy="30" r="8" stroke="currentColor" strokeWidth={strokeWidth}/>
          <line x1="50" y1="38" x2="50" y2="58" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round"/>
          <line x1="30" y1="48" x2="70" y2="48" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round"/>
          <line x1="50" y1="58" x2="38" y2="78" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round"/>
          <line x1="50" y1="58" x2="62" y2="78" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round"/>
        </svg>
      );

    case 'accumulation':
      return (
        <svg viewBox="0 0 100 100" className={classes} fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Abstract stacking */}
          <circle cx="50" cy="70" r="12" stroke="currentColor" strokeWidth={strokeWidth} opacity="0.9"/>
          <circle cx="50" cy="55" r="12" stroke="currentColor" strokeWidth={strokeWidth} opacity="0.7"/>
          <circle cx="50" cy="40" r="12" stroke="currentColor" strokeWidth={strokeWidth} opacity="0.5"/>
          <circle cx="50" cy="25" r="12" stroke="currentColor" strokeWidth={strokeWidth} opacity="0.3"/>
          {/* Upward movement */}
          <line x1="75" y1="65" x2="75" y2="25" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          <path d="M 75 25 L 70 30 M 75 25 L 80 30" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        </svg>
      );

    case 'biodiversity':
      return (
        <svg viewBox="0 0 100 100" className={classes} fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Abstract organic branching */}
          <line x1="50" y1="75" x2="50" y2="40" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round"/>
          <line x1="50" y1="50" x2="35" y2="38" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" opacity="0.8"/>
          <line x1="50" y1="50" x2="65" y2="38" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" opacity="0.8"/>
          <line x1="50" y1="58" x2="38" y2="52" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" opacity="0.6"/>
          <line x1="50" y1="58" x2="62" y2="52" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" opacity="0.6"/>
          <circle cx="35" cy="35" r="5" stroke="currentColor" strokeWidth={strokeWidth} opacity="0.8"/>
          <circle cx="65" cy="35" r="5" stroke="currentColor" strokeWidth={strokeWidth} opacity="0.8"/>
          <circle cx="50" cy="30" r="6" stroke="currentColor" strokeWidth={strokeWidth} opacity="0.9"/>
          <circle cx="25" cy="70" r="3" stroke="currentColor" strokeWidth={strokeWidth} opacity="0.5"/>
          <circle cx="75" cy="65" r="3" stroke="currentColor" strokeWidth={strokeWidth} opacity="0.5"/>
        </svg>
      );

    case 'alienation':
      return (
        <svg viewBox="0 0 100 100" className={classes} fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Abstract separation */}
          <circle cx="28" cy="50" r="10" stroke="currentColor" strokeWidth={strokeWidth}/>
          <line x1="28" y1="60" x2="28" y2="70" stroke="currentColor" strokeWidth={strokeWidth}/>
          {/* Division */}
          <line x1="50" y1="25" x2="50" y2="75" stroke="currentColor" strokeWidth="2" opacity="0.4"/>
          {/* Product form */}
          <rect x="65" y="43" width="14" height="14" stroke="currentColor" strokeWidth={strokeWidth}/>
        </svg>
      );

    case 'commodity':
      return (
        <svg viewBox="0 0 100 100" className={classes} fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Abstract cube */}
          <path d="M 35 45 L 50 37 L 65 45 L 65 65 L 50 73 L 35 65 Z" stroke="currentColor" strokeWidth={strokeWidth} strokeLinejoin="round"/>
          <line x1="50" y1="37" x2="50" y2="73" stroke="currentColor" strokeWidth={strokeWidth} opacity="0.5"/>
          <line x1="35" y1="45" x2="50" y2="53" stroke="currentColor" strokeWidth={strokeWidth} opacity="0.5"/>
          <line x1="65" y1="45" x2="50" y2="53" stroke="currentColor" strokeWidth={strokeWidth} opacity="0.5"/>
        </svg>
      );

    case 'mining':
      return (
        <svg viewBox="0 0 100 100" className={classes} fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Abstract terrain */}
          <path d="M 15 70 L 30 45 L 45 55 L 50 35 L 65 50 L 80 30 L 85 70" stroke="currentColor" strokeWidth={strokeWidth} fill="none" strokeLinejoin="round"/>
          {/* Excavation mark */}
          <path d="M 40 55 L 45 62 L 55 62 L 60 55" stroke="currentColor" strokeWidth={strokeWidth} fill="none"/>
        </svg>
      );

    default:
      return (
        <svg viewBox="0 0 100 100" className={classes} fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="50" cy="50" r="25" stroke="currentColor" strokeWidth={strokeWidth}/>
        </svg>
      );
  }
}
