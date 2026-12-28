/* The song starts with the guest's first touch (browsers do not allow it sooner) and pauses while the tab is hidden. */
export function startMusic() {
  const button = document.getElementById("music");
  if (!button) return;
  const audio = new Audio();
  audio.loop = true;
  audio.preload = "none";
  audio.src = button.dataset.src;

  const show = (on) => {
    button.classList.toggle("on", on);
    button.classList.toggle("invitemint-on", on);
    button.setAttribute("aria-label", on ? "Pause music" : "Play music");
  };
  audio.addEventListener("playing", () => show(true));
  audio.addEventListener("pause", () => show(false));
  const play = () => audio.play().catch(() => {});

  button.addEventListener("click", () => (audio.paused ? play() : audio.pause()));

  let armed = true;
  const first = (e) => {
    if (!armed) return;
    armed = false;
    if (!e.target.closest?.("#music")) play(); // a tap on the button is left to its own handler
  };
  ["pointerdown", "touchend", "keydown"].forEach((type) => addEventListener(type, first, { passive: true }));

  let resume = false;
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      resume = !audio.paused;
      audio.pause();
    } else if (resume) play();
  });
}
