// Results as a few lines of text, without giving anything away.
import type { Journey } from "./journey.ts";
import { isRight, pointsFor, type Round } from "./round.ts";

export const LINK = "https://phish.melcom.dev/";

export function shareDay(number: number, round: Round): string {
  const marks = round.played.map(([message, result]) => {
    if (!isRight(message, result)) return "🔴";
    if (!message.isPhish) return "🟢";
    return pointsFor(message, result) > 1 ? "🎣" : "🟡";
  });
  return `Spot the Phish, day ${number}: ${round.score}/${round.best}\n${marks.join("")}\n${LINK}`;
}

export function shareJourney({ score, best, phish }: Journey): string {
  return `I finished Spot the Phish with ${score}/${best}, and caught ${phish.caught} of ${phish.total} phish. 🎣\n${LINK}`;
}
