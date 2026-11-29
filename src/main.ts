import { birthdayContent } from "./config";
import "./style.css";

const app = document.querySelector<HTMLDivElement>("#app");

if (!app) {
  throw new Error("The birthday page could not find its app container.");
}

document.title = birthdayContent.pageTitle;

function textElement<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  className: string,
  text: string
): HTMLElementTagNameMap[K] {
  const element = document.createElement(tag);
  element.className = className;
  element.textContent = text;
  return element;
}

const page = document.createElement("main");
page.className = "birthday-page";

const sky = document.createElement("div");
sky.className = "star-field";
sky.setAttribute("aria-hidden", "true");

const hero = document.createElement("section");
hero.className = "hero";
hero.setAttribute("aria-labelledby", "birthday-heading");

const heart = textElement("span", "heart-mark", "♡");
heart.setAttribute("aria-hidden", "true");

const eyebrow = textElement("p", "eyebrow", birthdayContent.eyebrow);
const heading = textElement("h1", "hero-title", birthdayContent.heading);
heading.id = "birthday-heading";

const introduction = textElement(
  "p",
  "hero-copy",
  birthdayContent.introduction
);

const surpriseButton = textElement(
  "button",
  "surprise-button",
  birthdayContent.openButton
);
surpriseButton.type = "button";
surpriseButton.setAttribute("aria-expanded", "false");
surpriseButton.setAttribute("aria-controls", "birthday-note");

const note = document.createElement("section");
note.className = "note-card";
note.id = "birthday-note";
note.hidden = true;
note.setAttribute("aria-labelledby", "note-heading");
note.append(
  textElement("p", "note-kicker", birthdayContent.noteKicker),
  Object.assign(textElement("h2", "note-title", birthdayContent.noteHeading), {
    id: "note-heading"
  }),
  textElement("p", "note-copy", birthdayContent.note)
);

const footer = textElement("footer", "page-footer", birthdayContent.footer);

hero.append(heart, eyebrow, heading, introduction, surpriseButton);
page.append(sky, hero, note, footer);
app.append(page);

surpriseButton.addEventListener("click", () => {
  const isExpanded = surpriseButton.getAttribute("aria-expanded") === "true";
  note.hidden = isExpanded;
  surpriseButton.setAttribute("aria-expanded", String(!isExpanded));
  surpriseButton.textContent = isExpanded
    ? birthdayContent.openButton
    : birthdayContent.closeButton;
});
