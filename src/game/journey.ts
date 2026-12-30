// The whole story: which days are open, and how the player has done so far.
import type { Day } from "../story/message.ts";
import { isRight, Round, type Result } from "./round.ts";

export class Journey {
  /** One round for each day of the story, played or not. */
  readonly rounds: Round[];

  constructor(days: Day[], results: Result[][] = []) {
    this.rounds = days.map((day, i) => new Round(day, results[i]));
  }

  /** The first day that isn't finished. Undefined once the story is over. */
  get next(): number | undefined {
    const index = this.rounds.findIndex((round) => !round.isOver);
    return index < 0 ? undefined : index;
  }

  get isOver(): boolean {
    return this.next === undefined;
  }

  get hasBegun(): boolean {
    return this.rounds.some((round) => round.results.length > 0);
  }

  /** The story only makes sense in order, so each day opens when the one before it is finished. */
  isOpen(index: number): boolean {
    return this.next === undefined || index <= this.next;
  }

  get score(): number {
    return this.rounds.reduce((sum, round) => sum + round.score, 0);
  }

  get best(): number {
    return this.rounds.reduce((sum, round) => sum + round.best, 0);
  }

  get messages(): number {
    return this.rounds.reduce((sum, round) => sum + round.day.length, 0);
  }

  /** How many phish were in the days so far, and how many of them the player caught. */
  get phish(): { caught: number; total: number } {
    const all = this.rounds.flatMap((round) => round.played).filter(([m]) => m.isPhish);
    return { caught: all.filter(([m, result]) => isRight(m, result)).length, total: all.length };
  }

  /** For saving. */
  get results(): Result[][] {
    return this.rounds.map((round) => round.results);
  }
}
