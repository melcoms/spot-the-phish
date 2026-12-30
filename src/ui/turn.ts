// One message from start to finish: the call, the search for a clue, and the answer.
import { pointsFor, TRIES, type Call, type Result } from "../game/round.ts";
import type { Message } from "../story/message.ts";
import { button, el } from "./dom.ts";
import { Letter } from "./letter.ts";

/** Shows a message, and calls `onDone` when the player moves on. */
export function playTurn(
  stage: HTMLElement,
  message: Message,
  onAnswer: (result: Result) => void,
  onDone: () => void,
): void {
  const letter = new Letter(message);
  const desk = el("div.desk");
  desk.setAttribute("aria-live", "polite");
  stage.replaceChildren(letter.node, desk);

  const askForCall = () => {
    desk.replaceChildren(
      el("p.question", "What do you think?"),
      el(
        "div.choices",
        button("real", "It's real", () => decide("real")),
        button("phish", "It's a phish", () => decide("phish")),
      ),
    );
  };

  const decide = (call: Call) => {
    if (call === "phish" && message.isPhish) search();
    else finish({ call, foundClue: false });
  };

  const search = () => {
    let left = TRIES;
    const hint = el("p.question", "It is! What gives it away? Tap it.");
    const giveUp = button("quiet", "Show me", () => finish({ call: "phish", foundClue: false }));
    desk.replaceChildren(hint, giveUp);
    letter.startSearch((clue, node) => {
      if (clue) return finish({ call: "phish", foundClue: true });
      node.classList.add("wrong");
      left--;
      if (left === 0) return finish({ call: "phish", foundClue: false });
      hint.textContent = "That part's fine. One more try.";
    });
  };

  const finish = (result: Result) => {
    onAnswer(result);
    letter.stopSearch();
    letter.markClues();
    desk.replaceChildren(...explain(message, result), button("next", "Next", onDone));
    desk.scrollIntoView({ block: "nearest", behavior: "smooth" });
  };

  askForCall();
}

function headline(message: Message, { call, foundClue }: Result): string {
  if (!message.isPhish) return call === "real" ? "Right, it's real." : "This one was real.";
  if (call === "real") return "You're on the hook. It was a phish.";
  return foundClue ? "Got it!" : "It's a phish, and here's how you can tell.";
}

function explain(message: Message, result: Result): HTMLElement[] {
  const points = pointsFor(message, result);
  const title = el(
    "h3",
    headline(message, result),
    el("span.points", points > 0 ? `+${points}` : "0"),
  );
  title.dataset.points = String(points);
  const reasons =
    message.isPhish && el("ol.reasons", ...message.clues.map(({ why }) => el("li", why)));
  return [title, ...(reasons ? [reasons] : []), el("p.lesson", message.lesson)];
}
