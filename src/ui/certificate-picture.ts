// Draws the certificate, at a size that prints well on a landscape page.
import type { Journey } from "../game/journey.ts";
import { LINK } from "../game/share.ts";

const WIDTH = 2000;
const HEIGHT = 1414;
const MIDDLE = WIDTH / 2;
const COLORS = {
  paper: "#fffdf7",
  ink: "#0d2b33",
  soft: "#4d6b71",
  green: "#14746f",
  coral: "#c7321e",
  faint: "#d9ebe6",
};
/** This share of the points or more earns a distinction. */
const DISTINCTION = 0.9;

const display = (weight: number, size: number) =>
  `${weight} ${size}px "Bricolage Grotesque", system-ui, sans-serif`;
const plain = (size: number, weight = 400) => `${weight} ${size}px system-ui, sans-serif`;

interface Line {
  y: number;
  font: string;
  color: string;
}

function write(ctx: CanvasRenderingContext2D, text: string, { y, font, color }: Line, x = MIDDLE) {
  ctx.font = font;
  ctx.fillStyle = color;
  ctx.fillText(text, x, y);
}

/** Woven waves along each side, like the edge of a banknote, with a tile on every corner. */
function drawBorder(ctx: CanvasRenderingContext2D): void {
  const inset = 74;
  const strands = 5;
  const height = 17;
  const wave = 92;
  const sides: [x: number, y: number, length: number, turn: number][] = [
    [inset, inset, WIDTH - 2 * inset, 0],
    [WIDTH - inset, inset, HEIGHT - 2 * inset, Math.PI / 2],
    [WIDTH - inset, HEIGHT - inset, WIDTH - 2 * inset, Math.PI],
    [inset, HEIGHT - inset, HEIGHT - 2 * inset, -Math.PI / 2],
  ];
  ctx.lineWidth = 2.2;
  for (const [x, y, length, turn] of sides) {
    // A whole number of waves, so that every side starts and ends alike.
    const waves = Math.round(length / wave);
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(turn);
    for (let strand = 0; strand < strands; strand++) {
      const shift = (strand / strands) * 2 * Math.PI;
      ctx.strokeStyle = strand % 2 === 0 ? COLORS.green : COLORS.coral;
      ctx.globalAlpha = 0.75;
      ctx.beginPath();
      for (let at = 0; at <= length; at += 4) {
        const up = Math.sin((at / length) * waves * 2 * Math.PI + shift) * height;
        ctx.lineTo(at, up);
      }
      ctx.stroke();
    }
    ctx.restore();
  }
  for (const [x, y] of sides) drawCorner(ctx, x, y);
}

/** A tile with a diamond in it, which covers the loose ends of the strands. */
function drawCorner(ctx: CanvasRenderingContext2D, x: number, y: number): void {
  const half = 27;
  const diamond = 14;
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = COLORS.paper;
  ctx.fillRect(-half, -half, 2 * half, 2 * half);
  ctx.strokeStyle = COLORS.green;
  ctx.lineWidth = 4;
  ctx.strokeRect(-half, -half, 2 * half, 2 * half);
  ctx.rotate(Math.PI / 4);
  ctx.fillStyle = COLORS.coral;
  ctx.fillRect(-diamond, -diamond, 2 * diamond, 2 * diamond);
  ctx.restore();
}

/** A rosette with a fish hook in it. */
function drawSeal(ctx: CanvasRenderingContext2D, x: number, y: number, label: string): void {
  const points = 28;
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = COLORS.coral;
  ctx.beginPath();
  for (let i = 0; i < points * 2; i++) {
    const angle = (i / points) * Math.PI;
    const radius = i % 2 === 0 ? 122 : 108;
    ctx.lineTo(Math.cos(angle) * radius, Math.sin(angle) * radius);
  }
  ctx.fill();
  ctx.strokeStyle = COLORS.paper;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(0, 0, 94, 0, 2 * Math.PI);
  ctx.stroke();
  ctx.lineWidth = 13;
  ctx.lineCap = ctx.lineJoin = "round";
  ctx.stroke(new Path2D("M20 -58 V6 A28 28 0 0 1 -36 6 V-6 L-19 10"));
  ctx.fillStyle = COLORS.paper;
  ctx.font = display(700, 20);
  ctx.fillText(label, 0, 66);
  ctx.restore();
}

/** The largest size, up to `most`, at which the name fits. */
function sizeOfName(ctx: CanvasRenderingContext2D, name: string, most: number): number {
  ctx.font = display(700, most);
  return Math.min(most, (most * 1450) / ctx.measureText(name).width);
}

export async function drawCertificate(
  canvas: HTMLCanvasElement,
  journey: Journey,
  name: string,
  finishedOn: number,
): Promise<void> {
  await Promise.allSettled([700, 800].map((weight) => document.fonts.load(display(weight, 60))));
  canvas.width = WIDTH;
  canvas.height = HEIGHT;
  const ctx = canvas.getContext("2d")!;
  const { score, best, messages, phish, rounds } = journey;
  const hasDistinction = score >= DISTINCTION * best;

  ctx.fillStyle = COLORS.paper;
  ctx.fillRect(0, 0, WIDTH, HEIGHT);
  drawBorder(ctx);

  ctx.textAlign = "center";
  write(ctx, "Spot the Phish", { y: 232, font: display(700, 46), color: COLORS.coral });
  write(ctx, "Certificate of Completion", { y: 348, font: display(800, 104), color: COLORS.ink });
  write(ctx, "This certifies that", { y: 450, font: plain(36), color: COLORS.soft });

  const size = sizeOfName(ctx, name, 118);
  write(ctx, name, { y: 590, font: display(700, size), color: COLORS.green });
  ctx.fillStyle = COLORS.faint;
  ctx.fillRect(MIDDLE - 620, 632, 1240, 4);

  const work = `judged ${messages} messages over ${rounds.length} days of training in recognizing`;
  write(ctx, work, { y: 712, font: plain(36), color: COLORS.ink });
  const skills =
    "fake senders, lookalike addresses, misleading links, false urgency and payment fraud.";
  write(ctx, skills, { y: 766, font: plain(36), color: COLORS.ink });

  const figures: [value: string, label: string][] = [
    [`${score} / ${best}`, "Score"],
    [`${phish.caught} / ${phish.total}`, "Phish caught"],
    [new Date(finishedOn).toLocaleDateString("en-US", { dateStyle: "long" }), "Completed"],
  ];
  figures.forEach(([value, label], i) => {
    const x = MIDDLE + (i - 1) * 520;
    write(ctx, value, { y: 912, font: display(700, 58), color: COLORS.ink }, x);
    write(ctx, label, { y: 962, font: plain(30), color: COLORS.soft }, x);
  });

  drawSeal(ctx, MIDDLE, 1130, hasDistinction ? "Distinction" : "Completed");
  write(ctx, "Priya Raman", { y: 1130, font: display(700, 46), color: COLORS.ink }, 480);
  write(
    ctx,
    "IT desk, under the broken clock",
    { y: 1176, font: plain(28), color: COLORS.soft },
    480,
  );
  write(ctx, "Marta Osei", { y: 1130, font: display(700, 46), color: COLORS.ink }, 1520);
  write(ctx, "Tidewick Furniture", { y: 1176, font: plain(28), color: COLORS.soft }, 1520);

  const small = "Tidewick and its people are made up. The skills aren't.";
  const address = new URL(LINK).host;
  write(ctx, `${small}  ${address}`, { y: 1300, font: plain(26), color: COLORS.soft });
}
