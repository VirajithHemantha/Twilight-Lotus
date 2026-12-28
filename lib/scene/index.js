import { startEffects } from "./effects";
import { startMusic } from "./music";
import { startNav } from "./nav";
import { startRide } from "./ride";

export function start() {
  startRide();
  startMusic();
  startNav();
  startEffects();
  protectPictures();
}

/* no long-press menu or dragging on the artwork; text fields keep theirs */
function protectPictures() {
  document.addEventListener("contextmenu", (e) => {
    if (!e.target.closest?.("input,textarea,select")) e.preventDefault();
  }, true);
  document.addEventListener("dragstart", (e) => {
    if (/^(IMG|VIDEO|svg)$/i.test(e.target.nodeName || "")) e.preventDefault();
  }, true);
}
