import * as React from "react";

/** The catalog's plain-text notes, one line per point. Shown as text, never as HTML: the catalog is remote content. */
export const ReleaseNotes: React.FC<{ notes: string }> = ({ notes }) => {
  const lines = notes
    .split("\n")
    .map((line) => line.replace(/^\s*[-*•]\s*/, "").trim())
    .filter(Boolean);
  if (lines.length === 0) return <p className="text-sm text-ha-muted">No notes for this version.</p>;
  return (
    <ul className="list-disc pl-5 space-y-1 text-sm select-text">
      {lines.map((line, i) => (
        <li key={i}>{line}</li>
      ))}
    </ul>
  );
};
