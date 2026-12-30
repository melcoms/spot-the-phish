// Sends something with the device's own share sheet, or copies it where there isn't one.

/** Runs `send`, and says on the button how it went. */
async function attempt(trigger: HTMLButtonElement, send: () => Promise<string>): Promise<void> {
  try {
    const outcome = await send();
    if (outcome) trigger.textContent = outcome;
  } catch (error) {
    // Closing the share sheet isn't a problem.
    if ((error as Error).name !== "AbortError") trigger.textContent = "Sharing didn't work here";
  }
}

export function shareText(trigger: HTMLButtonElement, text: string): void {
  void attempt(trigger, async () => {
    if (navigator.share) {
      await navigator.share({ text });
      return "";
    }
    await navigator.clipboard.writeText(text);
    return "Copied";
  });
}

/** Devices that can't share a picture get the text instead. */
export function sharePicture(trigger: HTMLButtonElement, picture: File, text: string): void {
  if (!navigator.canShare?.({ files: [picture] })) return shareText(trigger, text);
  void attempt(trigger, async () => {
    await navigator.share({ files: [picture], text });
    return "";
  });
}
