// Starts the day, and moves from one message to the next.
import "./style.css";
import { dayNumber, storyFor } from "./game/calendar.ts";
import { loadResults, saveResults } from "./game/progress.ts";
import { Round } from "./game/round.ts";
import { DAYS } from "./story/days.ts";
import { $ } from "./ui/dom.ts";
import { setUpPeople } from "./ui/people.ts";
import { showSummary } from "./ui/summary.ts";
import { playTurn } from "./ui/turn.ts";

const number = dayNumber();
const round = new Round(storyFor(number, DAYS), loadResults(number));
const stage = $("stage");

function showProgress(): void {
  const at = Math.min(round.results.length + 1, round.day.length);
  $("where").textContent = `Day ${number} · ${at} of ${round.day.length}`;
}

function next(): void {
  scrollTo({ top: 0 });
  showProgress();
  const message = round.current;
  if (!message) return showSummary(stage, number, round);
  playTurn(
    stage,
    message,
    (result) => {
      round.record(result);
      saveResults(number, round.results);
    },
    next,
  );
}

function start(): void {
  $("intro").hidden = true;
  $("game").hidden = false;
  next();
}

setUpPeople();
$("start").addEventListener("click", start);
// Someone who has already begun today doesn't need the introduction again.
if (round.results.length > 0) start();
