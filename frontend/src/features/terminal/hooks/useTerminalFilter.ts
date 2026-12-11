import { useState, useMemo } from "react";
import type { TerminalLine } from "../types";

export type FilterCategory = "all" | "errors" | "bus" | "system";

export function useTerminalFilter(lines: TerminalLine[]) {
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [activeFilter, setActiveFilter] = useState<FilterCategory>("all");

  const filteredLines = useMemo(() => {
    let result = lines;

    if (activeFilter === "errors") {
      result = result.filter(
        (l) =>
          l.level === "error" ||
          l.level === "warn" ||
          l.text.includes("[E]") ||
          l.text.includes("[W]") ||
          l.text.includes("ERROR") ||
          l.text.includes("TIMEOUT")
      );
    } else if (activeFilter === "bus") {
      result = result.filter(
        (l) =>
          l.level === "tx" ||
          l.level === "rx" ||
          l.text.includes("TX ->") ||
          l.text.includes("RX <-") ||
          l.text.includes("CN105") ||
          l.text.includes("UART")
      );
    } else if (activeFilter === "system") {
      result = result.filter(
        (l) =>
          l.level === "system" ||
          l.text.includes("SYS-HEALTH") ||
          l.text.includes("OPENHVAC:BOOT") ||
          l.text.includes("Uptime") ||
          l.text.includes("Heap") ||
          l.text.includes("Rail") ||
          l.text.includes("Reset Reason")
      );
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter((l) => l.text.toLowerCase().includes(q));
    }

    return result;
  }, [lines, activeFilter, searchQuery]);

  const resetFilters = () => {
    setSearchQuery("");
    setActiveFilter("all");
  };

  return {
    searchQuery,
    setSearchQuery,
    activeFilter,
    setActiveFilter,
    filteredLines,
    resetFilters,
  };
}
