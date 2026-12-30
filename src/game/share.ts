// The result as a few lines of text, without giving anything away.
import { isRight, pointsFor, type Round } from "./round.ts";

const LINK = "https://phish.melcom.dev/";

export function shareText(number: number, round: Round): string {
  const marks = round.played.map(([message, result]) => {
    if (!isRight(message, result)) return "🔴";
    if (!message.isPhish) return "🟢";
    return pointsFor(message, result) > 1 ? "🎣" : "🟡";
  });
  return `Spot the Phish #${number}: ${round.score}/${round.best}\n${marks.join("")}\n${LINK}`;
}
