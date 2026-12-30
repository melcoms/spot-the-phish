// The end of the story: a name, and a certificate to keep.
import type { Journey } from "../game/journey.ts";
import { shareJourney } from "../game/share.ts";
import { drawCertificate } from "./certificate-picture.ts";
import { button, el } from "./dom.ts";
import { sharePicture } from "./share.ts";

const LONGEST_NAME = 60;
const FILE_NAME = "spot-the-phish-certificate.png";

interface Certificate {
  journey: Journey;
  name: string;
  finishedOn: number;
  onName(name: string): void;
}

const toFile = (canvas: HTMLCanvasElement): Promise<File> =>
  new Promise((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (blob) resolve(new File([blob], FILE_NAME, { type: "image/png" }));
      else reject(new Error("The certificate couldn't be drawn"));
    });
  });

function download(file: File): void {
  const link = el("a");
  link.href = URL.createObjectURL(file);
  link.download = file.name;
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 10_000);
}

async function showPicture(stage: HTMLElement, certificate: Certificate): Promise<void> {
  const { journey, name, finishedOn } = certificate;
  const canvas = el("canvas.certificate");
  canvas.setAttribute("role", "img");
  canvas.setAttribute("aria-label", `Certificate of Completion for ${name}`);
  await drawCertificate(canvas, journey, name, finishedOn);
  // Made ready now, because a share sheet only opens right after a tap.
  const file = await toFile(canvas);

  const share = button("quiet", "Share", () => sharePicture(share, file, shareJourney(journey)));
  stage.replaceChildren(
    el(
      "section.summary",
      canvas,
      button("next", "Save picture", () => download(file)),
      el(
        "div.choices",
        button("quiet", "Print or save as PDF", () => print()),
        share,
      ),
      button("quiet", "Change the name", () => askForName(stage, certificate)),
    ),
  );
}

function askForName(stage: HTMLElement, certificate: Certificate): void {
  const { journey, name, onName } = certificate;
  const input = el("input");
  input.type = "text";
  input.maxLength = LONGEST_NAME;
  input.required = true;
  input.autocomplete = "name";
  input.value = name;
  input.id = "certificate-name";
  const label = el("label", "The name to put on it");
  label.htmlFor = input.id;
  const submit = el("button.next", "Make my certificate");

  const form = el("form.name", label, input, submit);
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const typed = input.value.trim();
    if (!typed) return;
    onName(typed);
    void showPicture(stage, { ...certificate, name: typed });
  });

  const { score, best, phish } = journey;
  stage.replaceChildren(
    el(
      "section.summary",
      el("p.question", "You finished the story"),
      el("p.score", String(score), el("small", ` / ${best}`)),
      el("p.verdict", `You caught ${phish.caught} of ${phish.total} phish.`),
      form,
      el("p.note", "Your name and answers stay in this browser."),
    ),
  );
}

export function showCertificate(stage: HTMLElement, certificate: Certificate): void {
  if (certificate.name) void showPicture(stage, certificate);
  else askForName(stage, certificate);
}
