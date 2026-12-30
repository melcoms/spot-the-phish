// Which day it is in the story.
import type { Day } from "../story/message.ts";

const DAY_MS = 24 * 60 * 60 * 1000;
/** 30 December 2026. Months start at 0. */
const FIRST_DAY = Date.UTC(2026, 11, 30);

/** Counts days in the player's own time zone, starting at 1. */
export function dayNumber(now = new Date()): number {
  const today = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  return Math.max(1, Math.round((today - FIRST_DAY) / DAY_MS) + 1);
}

/** The story starts over when it runs out. */
export function storyFor(number: number, days: Day[]): Day {
  const day = days[(number - 1) % days.length];
  if (!day) throw new Error("There is no story to play");
  return day;
}
