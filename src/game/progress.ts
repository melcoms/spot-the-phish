// Remembers how far the player is. Kept in this browser only.
import type { Result } from "./round.ts";

const KEY = "journey";
/** Used at first, when there was only one day at a time. */
const OLD_KEY = "progress";

export interface Progress {
  /** The answers for each day. */
  results: Result[][];
  /** For the certificate. */
  name: string;
  /** When the last day was finished, in ms since 1970. */
  finishedOn?: number;
}

function read<T>(key: string): T | null {
  try {
    return JSON.parse(localStorage.getItem(key) ?? "null");
  } catch {
    return null;
  }
}

export function loadProgress(): Progress {
  const saved = read<Progress>(KEY);
  if (Array.isArray(saved?.results)) return { ...saved, name: saved.name ?? "" };
  const old = read<{ results: Result[] }>(OLD_KEY);
  return { results: Array.isArray(old?.results) ? [old.results] : [], name: "" };
}

export function saveProgress(progress: Progress): void {
  try {
    localStorage.setItem(KEY, JSON.stringify(progress));
  } catch {
    // It just won't be there after a reload.
  }
}
