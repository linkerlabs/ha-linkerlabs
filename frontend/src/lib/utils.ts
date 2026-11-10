import { type ClassValue, clsx } from "clsx";

/**
 * Lightweight class merger using pure clsx.
 * Avoids the 100 KB AST parsing overhead of tailwind-merge.
 */
export function cn(...inputs: ClassValue[]): string {
  return clsx(inputs);
}
