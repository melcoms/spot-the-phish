// Small helpers for building the page.
export const $ = <T extends HTMLElement = HTMLElement>(id: string): T =>
  document.getElementById(id) as T;

type Child = Node | string | false | undefined;

/** Makes an element: `el("p.note", "Hello")`. The part after the dot is its class. */
export function el<K extends keyof HTMLElementTagNameMap>(
  tag: K | `${K}.${string}`,
  ...children: Child[]
): HTMLElementTagNameMap[K] {
  const [name, ...classes] = tag.split(".");
  const node = document.createElement(name as K);
  node.classList.add(...classes);
  node.append(...children.filter((child) => child !== false && child !== undefined));
  return node;
}

export function button(style: string, label: string, onClick: () => void): HTMLButtonElement {
  const node = el(`button.${style}`, label);
  node.type = "button";
  node.addEventListener("click", onClick);
  return node;
}
