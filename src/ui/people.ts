// The card with everyone's real addresses. It's never more than one tap away.
import { CONTACTS } from "../story/world.ts";
import { $, el } from "./dom.ts";

export function setUpPeople(): void {
  const card = $<HTMLDialogElement>("people");
  $("people-list").replaceChildren(
    ...CONTACTS.flatMap(({ title, people }) => [
      el("h3", title),
      el(
        "ul",
        ...people.map(({ name, about, addresses }) =>
          el(
            "li",
            el("b", name),
            el("span.about", about),
            ...addresses.map((address) => el("span.address", address)),
          ),
        ),
      ),
    ]),
  );
  $("open-people").addEventListener("click", () => card.showModal());
  // A click on the card itself hits something inside it. Only the backdrop is the dialog.
  card.addEventListener("click", (event) => {
    if (event.target === card) card.close();
  });
}
