import React from "react";

/** Which connector and cable fit which unit: kept in one place, outside the firmware and the release catalog. */
export const COMPATIBILITY_URL = "https://github.com/LinkerLabs/openhvac/blob/main/docs/compatibility.md";

export const CompatibilityLink: React.FC = () => (
  <a className="text-ha-primary underline" href={COMPATIBILITY_URL} target="_blank" rel="noreferrer">
    Where to plug it in
  </a>
);
