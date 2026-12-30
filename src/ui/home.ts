// The introduction, and a way back into any day that's open.
import type { Journey } from "../game/journey.ts";
import { $, el } from "./dom.ts";

function dayButton(journey: Journey, index: number, onPick: (index: number) => void): HTMLElement {
  const round = journey.rounds[index]!;
  const status = round.isOver
    ? `${round.score}/${round.best}`
    : index === journey.next
      ? "Next"
      : "Locked";
  const node = el("button.day", el("b", String(index + 1)), el("span", status));
  node.type = "button";
  node.disabled = !journey.isOpen(index);
  node.dataset.state = status === "Next" ? "next" : round.isOver ? "done" : "locked";
  node.setAttribute("aria-label", `Day ${index + 1}: ${status}`);
  node.addEventListener("click", () => onPick(index));
  return el("li", node);
}

function invitation(journey: Journey): string {
  if (journey.isOver) return "See your certificate";
  if (!journey.hasBegun) return "Open the inbox";
  return `Continue with day ${journey.next! + 1}`;
}

/** `onStart` carries on with the story. `onPick` opens one day. */
export function showHome(journey: Journey, onStart: () => void, onPick: (i: number) => void): void {
  $("home").hidden = false;
  $("game").hidden = true;
  const start = $<HTMLButtonElement>("start");
  start.textContent = invitation(journey);
  start.onclick = onStart;
  $("days").replaceChildren(...journey.rounds.map((_, i) => dayButton(journey, i, onPick)));
}
