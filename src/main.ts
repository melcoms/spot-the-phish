// Moves the player through the story, from the first message to the certificate.
import "./style.css";
import { Journey } from "./game/journey.ts";
import { loadProgress, saveProgress } from "./game/progress.ts";
import { Round } from "./game/round.ts";
import { DAYS } from "./story/days.ts";
import { showCertificate } from "./ui/certificate.ts";
import { $ } from "./ui/dom.ts";
import { showHome } from "./ui/home.ts";
import { setUpPeople } from "./ui/people.ts";
import { showSummary } from "./ui/summary.ts";
import { playTurn } from "./ui/turn.ts";

const progress = loadProgress();
const journey = new Journey(DAYS, progress.results);
const stage = $("stage");

function save(): void {
  progress.results = journey.results;
  if (journey.isOver) progress.finishedOn ??= Date.now();
  saveProgress(progress);
}

function openGame(where: string): void {
  $("home").hidden = true;
  $("game").hidden = false;
  $("where").textContent = where;
  scrollTo({ top: 0 });
}

function goHome(): void {
  showHome(journey, carryOn, playDay);
  scrollTo({ top: 0 });
}

/** Goes on with the story: the next day, or the certificate once there are none left. */
function carryOn(): void {
  if (journey.next !== undefined) playDay(journey.next);
  else openCertificate();
}

function openCertificate(): void {
  openGame("Certificate");
  showCertificate(stage, {
    journey,
    name: progress.name,
    finishedOn: progress.finishedOn ?? Date.now(),
    onName(name) {
      progress.name = name;
      save();
    },
  });
}

/** Plays a day. One that's already finished can be played again, but only for practice. */
function playDay(index: number): void {
  const original = journey.rounds[index]!;
  const isReplay = original.isOver;
  const round = isReplay ? new Round(original.day) : original;
  const number = index + 1;

  const nextMessage = () => {
    const at = Math.min(round.results.length + 1, round.day.length);
    openGame(`Day ${number} · ${at} of ${round.day.length}`);
    const message = round.current;
    if (!message) {
      const label =
        journey.next === undefined ? "Get your certificate" : `On to day ${journey.next + 1}`;
      return showSummary(stage, number, round, isReplay, { label, go: carryOn });
    }
    playTurn(
      stage,
      message,
      (result) => {
        round.record(result);
        if (!isReplay) save();
      },
      nextMessage,
    );
  };
  nextMessage();
}

setUpPeople();
$("go-home").addEventListener("click", goHome);
goHome();
