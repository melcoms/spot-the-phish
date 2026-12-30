// Draws a message. Real and fake ones are drawn the same way, because that's the point.
import { clueAbout, cutText, type Piece } from "../game/pieces.ts";
import type { Clue, Link, Message } from "../story/message.ts";
import { el } from "./dom.ts";

/** What happens when the player taps a piece while looking for clues. */
type OnTap = (clue: Clue | undefined, node: HTMLElement) => void;

const AVATAR_COLORS = 6;
/** The same name always gets the same color, so a fake looks just like the real one. */
const colorOf = (name: string): string =>
  String([...name].reduce((sum, letter) => sum + letter.charCodeAt(0), 0) % AVATAR_COLORS);

export class Letter {
  readonly node: HTMLElement;
  private readonly message: Message;
  private readonly pieces: { node: HTMLElement; clue?: Clue }[] = [];

  constructor(message: Message) {
    this.message = message;
    this.node = message.channel === "email" ? this.drawEmail() : this.drawText();
  }

  /** Lets the player tap any piece. */
  startSearch(onTap: OnTap): void {
    this.node.classList.add("searching");
    for (const { node, clue } of this.pieces) {
      node.tabIndex = 0;
      node.setAttribute("role", "button");
      node.onclick = () => onTap(clue, node);
      node.onkeydown = (event) => {
        if (event.key !== "Enter" && event.key !== " ") return;
        event.preventDefault();
        onTap(clue, node);
      };
    }
  }

  stopSearch(): void {
    this.node.classList.remove("searching");
    for (const { node } of this.pieces) {
      node.removeAttribute("tabindex");
      node.removeAttribute("role");
      node.onclick = node.onkeydown = null;
    }
  }

  /** Numbers every clue, to go with the list of reasons. */
  markClues(): void {
    if (!this.message.isPhish) return;
    for (const { node, clue } of this.pieces) {
      if (!clue) continue;
      node.classList.add("clue");
      node.dataset.number = String(this.message.clues.indexOf(clue) + 1);
    }
  }

  private piece({ text, clue }: Piece, style = "span"): HTMLElement {
    const node = el(style as "span", text);
    node.classList.add("piece");
    this.pieces.push({ node, clue });
    return node;
  }

  private paragraph(text: string): HTMLElement {
    const pieces = cutText(this.message, text).map((piece) => this.piece(piece));
    return el("p", ...pieces.flatMap((node) => [node, " "]));
  }

  /** A link with its real address next to it. It doesn't lead anywhere. */
  private link({ label, url }: Link): HTMLElement {
    const [address = { text: url }] = cutText(this.message, url);
    return el(
      "p.link",
      el("span.label", label),
      el("span.goes-to", "goes to ", this.piece({ ...address, text: url })),
    );
  }

  private body(): HTMLElement[] {
    return this.message.body.map((part) =>
      typeof part === "string" ? this.paragraph(part) : this.link(part),
    );
  }

  private address(): HTMLElement {
    const { address } = this.message;
    return this.piece({ text: address, clue: clueAbout(this.message, "address") }, "span.address");
  }

  private sender(): HTMLElement {
    const { from, time } = this.message;
    const avatar = el("span.avatar", from.charAt(0));
    avatar.dataset.color = colorOf(from);
    return el("header", avatar, el("div", el("b", from), this.address()), el("time", time));
  }

  private drawEmail(): HTMLElement {
    const { subject = "", attachment } = this.message;
    return el(
      "article.letter.email",
      this.sender(),
      el("h2", this.piece({ text: subject, clue: clueAbout(this.message, "subject") })),
      ...this.body(),
      attachment &&
        el(
          "p.attachment",
          this.piece({ text: attachment, clue: clueAbout(this.message, "attachment") }),
        ),
    );
  }

  private drawText(): HTMLElement {
    return el("article.letter.text", this.sender(), el("div.bubble", ...this.body()));
  }
}
