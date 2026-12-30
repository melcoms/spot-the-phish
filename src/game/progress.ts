// Remembers today's answers, so that a reload doesn't start the day over. Kept in this browser only.
import type { Result } from "./round.ts";

const KEY = "progress";

interface Progress {
  number: number;
  results: Result[];
}

export function loadResults(number: number): Result[] {
  try {
    const saved: Progress | null = JSON.parse(localStorage.getItem(KEY) ?? "null");
    return saved?.number === number && Array.isArray(saved.results) ? saved.results : [];
  } catch {
    return [];
  }
}

export function saveResults(number: number, results: Result[]): void {
  try {
    localStorage.setItem(KEY, JSON.stringify({ number, results } satisfies Progress));
  } catch {
    // It just won't be there after a reload.
  }
}
