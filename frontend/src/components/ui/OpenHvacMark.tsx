import * as React from "react";
import { cn } from "@/core/utils";

export interface OpenHvacMarkProps extends React.SVGAttributes<SVGSVGElement> {
  className?: string;
  /** Accessible name. Omit when the mark is decorative (next to a text label). */
  title?: string;
}

/**
 * The OpenHVAC product mark: a split-unit air conditioner, icon only (no wordmark).
 * Single colour via `currentColor`, so it follows the HA theme and any text colour utility.
 * Size it with a height class (`h-5`); the width follows the 28:17 aspect ratio.
 */
export const OpenHvacMark: React.FC<OpenHvacMarkProps> = ({ className, title, ...rest }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 3.5 28 17"
    fill="none"
    role={title ? "img" : undefined}
    aria-hidden={title ? undefined : true}
    className={cn("h-5 w-auto", className)}
    {...rest}
  >
    {title && <title>{title}</title>}
    <path
      fill="currentColor"
      fillRule="evenodd"
      d="M3 4.5C1.89543 4.5 1 5.39543 1 6.5V13C1 14.1046 1.89543 15 3 15H25C26.1046 15 27 14.1046 27 13V6.5C27 5.39543 26.1046 4.5 25 4.5H3ZM5.5 11.75C5.08579 11.75 4.75 12.0858 4.75 12.5C4.75 12.9142 5.08579 13.25 5.5 13.25H22.5C22.9142 13.25 23.25 12.9142 23.25 12.5C23.25 12.0858 22.9142 11.75 22.5 11.75H5.5ZM23.25 8C23.25 8.55228 22.8023 9 22.25 9C21.6977 9 21.25 8.55228 21.25 8C21.25 7.44772 21.6977 7 22.25 7C22.8023 7 23.25 7.44772 23.25 8Z"
    />
    <path
      d="M8 17L7.1 19.2M14 17V19.3M20 17L20.9 19.2"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
  </svg>
);
