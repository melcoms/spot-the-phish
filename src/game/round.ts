// One day's game: five messages, what the player made of them, and the score.
import type { Day, Message } from "../story/message.ts";

export type Call = "real" | "phish";

export interface Result {
  call: Call;
  /** For a phish: whether the player found something that gives it away. */
  foundClue: boolean;
}

/** One for the right call, and one more for proving it. Real messages have nothing to prove. */
const POINTS = 2;
/** Wrong taps allowed while looking for a clue. */
export const TRIES = 2;

export const isRight = (message: Message, { call }: Result): boolean =>
  (call === "phish") === message.isPhish;

export function pointsFor(message: Message, result: Result): number {
  if (!isRight(message, result)) return 0;
  return message.isPhish && !result.foundClue ? 1 : POINTS;
}

export class Round {
  readonly day: Day;
  readonly results: Result[];

  /** Carries on from earlier results, if there are any. */
  constructor(day: Day, results: Result[] = []) {
    this.day = day;
    this.results = results.slice(0, day.length);
  }

  /** The message to look at now. Undefined once the day is over. */
  get current(): Message | undefined {
    return this.day[this.results.length];
  }

  get isOver(): boolean {
    return this.current === undefined;
  }

  get score(): number {
    return this.played.reduce((sum, [message, result]) => sum + pointsFor(message, result), 0);
  }

  get best(): number {
    return this.day.length * POINTS;
  }

  /** Every message so far, with its result. */
  get played(): [Message, Result][] {
    return this.results.flatMap((result, i): [Message, Result][] => {
      const message = this.day[i];
      return message ? [[message, result]] : [];
    });
  }

  record(result: Result): void {
    if (this.current) this.results.push(result);
  }
}
