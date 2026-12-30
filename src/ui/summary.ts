// The end of a day: the score, what happened to each message, and where to go next.
import { isRight, type Round } from "../game/round.ts";
import { shareDay } from "../game/share.ts";
import { button, el } from "./dom.ts";
import { shareText } from "./share.ts";

/** From the best to the worst. The first one that the score reaches is shown. */
const VERDICTS: [share: number, text: string][] = [
  [1, "Nothing gets past you."],
  [0.8, "Sharp eyes."],
  [0.6, "Not bad. A few slipped by."],
  [0.4, "The hook came close."],
  [0, "They'd have had a good day."],
];

interface Next {
  label: string;
  go(): void;
}

/** `isReplay` is for days that were finished before. Their first score is the one that counts. */
export function showSummary(
  stage: HTMLElement,
  number: number,
  round: Round,
  isReplay: boolean,
  next: Next,
): void {
  const { score, best } = round;
  const verdict = VERDICTS.find(([least]) => score >= least * best)?.[1] ?? "";
  const rows = round.played.map(([message, result]) => {
    const right = isRight(message, result);
    const row = el(
      "li",
      el("b", message.from),
      el("span", message.isPhish ? "Phish" : "Real"),
      el("span.outcome", right ? "Right" : "Wrong"),
    );
    row.dataset.right = String(right);
    return row;
  });
  const share = button("quiet", "Share this day", () => shareText(share, shareDay(number, round)));
  stage.replaceChildren(
    el(
      "section.summary",
      el("p.question", `Day ${number} is done`),
      el("p.score", String(score), el("small", ` / ${best}`)),
      el("p.verdict", verdict),
      isReplay && el("p.note", "This was for practice. Your first score still counts."),
      el("ul.rows", ...rows),
      button("next", next.label, next.go),
      share,
    ),
  );
}
