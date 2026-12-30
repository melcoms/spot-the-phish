// The end of the day: the score, what happened to each message, and a way to share it.
import { isRight, type Round } from "../game/round.ts";
import { shareText } from "../game/share.ts";
import { button, el } from "./dom.ts";

/** From the best to the worst. The first one that the score reaches is shown. */
const VERDICTS: [share: number, text: string][] = [
  [1, "Nothing gets past you."],
  [0.8, "Sharp eyes."],
  [0.6, "Not bad. A few slipped by."],
  [0.4, "The hook came close."],
  [0, "They'd have had a good day."],
];

async function share(text: string, trigger: HTMLButtonElement): Promise<void> {
  try {
    if (navigator.share) return await navigator.share({ text });
    await navigator.clipboard.writeText(text);
    trigger.textContent = "Copied";
  } catch (error) {
    // Closing the share sheet isn't a problem.
    if ((error as Error).name !== "AbortError") trigger.textContent = "Sharing didn't work here";
  }
}

export function showSummary(stage: HTMLElement, number: number, round: Round): void {
  const { score, best } = round;
  const verdict = VERDICTS.find(([least]) => score >= least * best)?.[1] ?? "";
  const rows = round.played.map(([message, result]) => {
    const row = el(
      "li",
      el("b", message.from),
      el("span", message.isPhish ? "Phish" : "Real"),
      el("span.outcome", isRight(message, result) ? "Right" : "Wrong"),
    );
    row.dataset.right = String(isRight(message, result));
    return row;
  });
  const shareButton = button("next", "Share", () => {
    void share(shareText(number, round), shareButton);
  });
  stage.replaceChildren(
    el(
      "section.summary",
      el("p.question", `Day ${number} is done`),
      el("p.score", String(score), el("small", ` / ${best}`)),
      el("p.verdict", verdict),
      el("ul.rows", ...rows),
      shareButton,
      el("p.note", "Five new messages arrive tomorrow."),
    ),
  );
}
