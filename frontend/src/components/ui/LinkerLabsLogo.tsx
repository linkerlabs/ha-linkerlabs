import React from "react";

export interface LinkerLabsLogoProps {
  className?: string;
  size?: number | string;
}

/**
 * Official LinkerLabs interlocking chain/link geometric brand mark.
 * Geometry is frontend/logo.svg. Left link follows the text colour (white in dark themes, dark in
 * light ones); right link is the fixed brand cyan (`--ha-brand`, #0ea5e9).
 */
export const LinkerLabsLogo: React.FC<LinkerLabsLogoProps> = ({
  className = "h-5 w-auto",
  size,
}) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 244.311 176.777"
      width={size}
      height={size}
      className={className}
      fill="none"
      role="img"
      aria-label="LinkerLabs"
    >
      <g id="linkerlabs-logo">
        <polygon
          points="88.388,176.777 0,88.388 88.388,0 117.913,29.525 100.235,47.202 88.388,35.355 35.355,88.388 88.388,141.421 141.421,88.388 126.398,73.365 144.076,55.688 176.777,88.388"
          fill="currentColor"
        />
        <polygon
          points="244.311,88.388 155.923,176.777 126.398,147.252 144.076,129.574 155.923,141.421 208.956,88.388 155.923,35.355 102.89,88.388 117.913,103.411 100.235,121.089 67.535,88.388 155.923,0"
          fill="var(--ha-brand)"
        />
      </g>
    </svg>
  );
};
