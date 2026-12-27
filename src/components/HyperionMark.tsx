import type { CSSProperties } from "react";

interface HyperionMarkProps {
  className?: string;
  leftFill?: string;
  rightFill?: string;
  accentFill?: string;
  style?: CSSProperties;
}

export function HyperionMark({
  className = "w-full h-full",
  leftFill = "#FFFFFF",
  rightFill = "#FFFFFF",
  accentFill = "#FFFFFF",
  style,
}: HyperionMarkProps) {
  return (
    <svg
      className={className}
      fill="none"
      viewBox="0 0 128 128"
      style={style}
      aria-hidden="true"
    >
      <path
        d="M20 14 L52 14 L46 22 L46 54 L54 54 L62 62 L54 62 L46 62 L46 106 L52 114 L20 114 L26 106 L26 22 Z"
        fill={leftFill}
      />
      <path
        d="M76 14 L108 14 L102 22 L102 106 L108 114 L76 114 L82 106 L82 62 L74 62 L66 62 L74 54 L82 54 L82 22 Z"
        fill={rightFill}
      />
      <path d="M56 66 L72 66 L68 74 L60 74 Z" fill={accentFill} />
    </svg>
  );
}
