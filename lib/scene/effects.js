/* Gold bursts, petal showers, card entrances and the scroll hint. */
import { $, $$, PETALS, reduced } from "./util";

const STAR = '<svg viewBox="0 0 20 20"><path d="M10 0C11 7 13 9 20 10 13 11 11 13 10 20 9 13 7 11 0 10 7 9 9 7 10 0Z" fill="#fff3cf"/></svg>';

export function startEffects() {
  const reduce = reduced(), fx = $("#fx");
  const add = (el, cls) => { el.className = cls; fx.append(el); return el; };
  const play = (el, frames, options) => { el.animate(frames, options).onfinish = () => el.remove(); };

  function burst(x, y, n, big) {
    if (reduce) return;
    for (let i = 0; i < n; i++) {
      const star = Math.random() < .35, el = add(document.createElement("div"), star ? "wow-star" : "wow-sp");
      if (star) el.innerHTML = STAR;
      const a = Math.random() * Math.PI * 2, d = (big ? 90 : 40) + Math.random() * (big ? 160 : 60), sc = .6 + Math.random() * (big ? 1.4 : .8);
      play(el, [
        { transform: `translate(${x}px,${y}px) scale(0)`, opacity: 1 },
        { transform: `translate(${x + Math.cos(a) * d * .6}px,${y + Math.sin(a) * d * .6}px) scale(${sc}) rotate(90deg)`, opacity: 1, offset: .4 },
        { transform: `translate(${x + Math.cos(a) * d}px,${y + Math.sin(a) * d + 40}px) scale(0) rotate(180deg)`, opacity: 0 },
      ], { duration: 900 + Math.random() * 700, easing: "cubic-bezier(.2,.8,.3,1)" });
    }
  }
  function petalRain(n) {
    if (reduce) return;
    for (let i = 0; i < n; i++) {
      const im = add(new Image(), "wow-pt"), x = Math.random() * innerWidth, dx = (Math.random() - .5) * 220;
      im.src = PETALS[i % PETALS.length]; im.alt = ""; im.style.width = 16 + Math.random() * 20 + "px";
      play(im, [
        { transform: `translate(${x}px,-40px) rotate(0)`, opacity: 0 },
        { opacity: 1, offset: .1 },
        { transform: `translate(${x + dx}px,${innerHeight + 60}px) rotate(${360 + Math.random() * 540}deg)`, opacity: .9 },
      ], { duration: 2600 + Math.random() * 2400, delay: Math.random() * 900, easing: "cubic-bezier(.3,.1,.6,1)", fill: "backwards" });
    }
  }

  /* touch: a small burst; the mouse leaves a short sparkle trail */
  addEventListener("pointerdown", (e) => burst(e.clientX, e.clientY, 10, false), { passive: true });
  let lastTrail = 0;
  addEventListener("pointermove", (e) => {
    const now = performance.now(); if (e.pointerType !== "mouse" || reduce || now - lastTrail < 45) return; lastTrail = now;
    play(add(document.createElement("div"), "wow-sp"), [
      { transform: `translate(${e.clientX}px,${e.clientY}px) scale(1)`, opacity: .9 },
      { transform: `translate(${e.clientX + (Math.random() - .5) * 20}px,${e.clientY + 18}px) scale(0)`, opacity: 0 },
    ], { duration: 800, easing: "ease-out" });
  }, { passive: true });

  $("#opening").addEventListener("click", (e) => { burst(e.clientX || innerWidth / 2, e.clientY || innerHeight / 2, 40, true); petalRain(40); }, { once: true });
  ["invite:rsvp", "invite:wish"].forEach((type) => addEventListener(type, () => setTimeout(() => { burst(innerWidth / 2, innerHeight / 2, 50, true); petalRain(45); }, 50)));

  /* cards: their contents arrive one after another once the card is mostly visible */
  const cards = $$("#blocks .glass"), closing = $(".finale-copy");
  cards.forEach((g) => [...$$(".gin>*", g), ...$$(".prog li,.countdown>div,.rform>*", g)].forEach((el, i) => el.style.setProperty("--s", i)));
  let finished = false;
  requestAnimationFrame(function loop() {
    cards.forEach((g) => {
      const o = parseFloat(g.style.getPropertyValue("--op")) || 0, shown = g.classList.contains("wow-in");
      if (o > .55 && !shown) {
        g.classList.add("wow-in");
        if (g.closest("#rsvp,#date")) { const r = g.getBoundingClientRect(); burst(r.left + r.width / 2, r.top + 40, 14, false); }
      } else if (o < .04 && shown) g.classList.remove("wow-in");
    });
    const o = parseFloat(closing.style.opacity) || 0;
    if (o > .8 && !finished) { finished = true; petalRain(36); const r = closing.getBoundingClientRect(); burst(innerWidth / 2, r.top + r.height / 2, 36, true); }
    else if (o < .05) finished = false;
    requestAnimationFrame(loop);
  });

  /* countdown: flip the digits when they change */
  const countdown = $("#countdown");
  if (countdown && !reduce) new MutationObserver((list) => list.forEach(({ target }) => {
    const el = target.nodeType === 3 ? target.parentElement : target; if (!el?.matches("strong")) return;
    el.classList.remove("tick"); void el.offsetWidth; el.classList.add("tick");
  })).observe(countdown, { subtree: true, childList: true, characterData: true });

  /* the oars row faster while the guest is scrolling */
  let rate = 1, set = 1, rowing = [], lastY = scrollY, lastTs = performance.now();
  requestAnimationFrame(function row(now) {
    const y = window.__sy || 0, dt = Math.max(16, now - lastTs), want = 1 + Math.min(.5, Math.abs(y - lastY) / dt * .5); lastY = y; lastTs = now;
    rate += (want - rate) * (want > rate ? .25 : .04);
    const step = Math.round(rate * 8) / 8;
    if (step !== set) {
      set = step; if (!rowing.length) rowing = $$("#crossing,#crossing .row-oar *").flatMap((el) => el.getAnimations());
      rowing.forEach((a) => a.updatePlaybackRate(step));
    }
    requestAnimationFrame(row);
  });

  /* scroll hint, until the ending */
  const hint = $("#scrollHint"), root = document.documentElement;
  setInterval(() => hint.classList.toggle("off", scrollY + innerHeight >= root.scrollHeight - innerHeight * .35), 200);
}
