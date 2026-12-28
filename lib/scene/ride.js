/* The scroll-driven journey: opening screen, the filmed boat ride, the river crossing behind the cards, the sunset ending. */
import route from "./route.json";
import { $, $$, clamp, ease, lerp, PETALS, put, reduced, sstep } from "./util";

const MOVIE = "/new/lotus-ride.mp4";
const BOAT_BASE = 220;

/* ---------- The route: a virtual boat on a 2880x1620 lake. It is not drawn; its height on screen
   decides whether a card sits in the upper or the lower half on phones. ---------- */
const COUNT = route.path.length / 2, STEP = route.pathStep, LENGTH = (COUNT - 1) * STEP;
const S_END = clamp(route.parkAt, 60, LENGTH);
const PX = new Float32Array(COUNT), PY = new Float32Array(COUNT), TH = new Float32Array(COUNT);
const wrapA = (a) => { while (a > Math.PI) a -= 2 * Math.PI; while (a < -Math.PI) a += 2 * Math.PI; return a; };
for (let i = 0; i < COUNT; i++) { PX[i] = route.path[i * 2]; PY[i] = route.path[i * 2 + 1]; }
for (let i = 0, prev = 0; i < COUNT; i++) {                    // unwrapped heading along the route
  const a = Math.max(0, i - 4), b = Math.min(COUNT - 1, i + 4);
  let t = Math.atan2(PY[b] - PY[a], PX[b] - PX[a]);
  if (i) t = prev + wrapA(t - prev);
  TH[i] = prev = t;
}
{
  const raw = Float32Array.from(TH);                           // then smoothed
  for (let i = 0; i < COUNT; i++) { let a = 0; for (let k = -5; k <= 5; k++) a += raw[clamp(i + k, 0, COUNT - 1)]; TH[i] = a / 11; }
}
const along = (arr, s) => { const f = clamp(s / STEP, 0, COUNT - 1.001), i = Math.floor(f); return arr[i] + (arr[i + 1] - arr[i]) * (f - i); };
const thAt = (s) => along(TH, s);
const curvAt = (s) => clamp(Math.abs(thAt(s + 85) - thAt(s - 85)) / 1.25, 0, 1); // 0 = straight water, 1 = tight bend
const thLong = (s) => { let a = 0; for (let k = -6; k <= 6; k++) a += thAt(s + k * 45); return a / 13; };
function boatAt(s) {
  const a = clamp(s - 14, 0, LENGTH), b = clamp(s + 14, 0, LENGTH), dx = along(PX, b) - along(PX, a), dy = along(PY, b) - along(PY, a);
  const ty = dy / (Math.hypot(dx, dy) || 1), ext = s < 0 ? s : s > LENGTH ? s - LENGTH : 0;
  return { y: along(PY, clamp(s, 0, LENGTH)) + ty * ext, ty };
}

export function startRide() {
  const reduce = reduced(), root = document.documentElement, params = new URLSearchParams(location.search);
  const film = $("#film"), reel = $("video", film), pond = $("#goldPond"), water = $("#goldWater"), crossing = $("#crossing");
  const hero = $("#introCopy"), cue = $("#cue"), scrim = $("#scrim"), progress = $("#progress"), closing = $(".finale-copy");
  const dots = $$("#dots a").map((a) => ({ a, target: $(a.getAttribute("href")) }));

  /* read only by the element that carries them, so its contents need not be restyled */
  [["--op", "<number>", "0"], ["--ty", "<length>", "46px"], ["--sc", "<number>", ".95"]].forEach(([name, syntax, initialValue]) => {
    try { CSS.registerProperty({ name, syntax, inherits: false, initialValue }); } catch {}
  });

  /* ---------- Opening screen (skip with ?intro=0) ---------- */
  let waiting = false, openAt = null, sWait = -90, sStart = 70, openZoom = 1;
  const opening = $("#opening");
  if (params.get("intro") === "0") opening.hidden = true;
  else {
    root.classList.add("locked");
    waiting = true; sStart = 250; sWait = 140; openZoom = 1.14;
    const go = () => {
      if (openAt !== null) return;
      opening.classList.add("gone");
      openAt = performance.now() - (reduce ? 9000 : 0);
      setTimeout(() => root.classList.remove("locked"), reduce ? 0 : 900);
      setTimeout(() => { opening.hidden = true; }, 1100);
    };
    opening.addEventListener("click", go);
    opening.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") go(); });
  }

  /* ---------- The filmed ride: scrolling moves the video. It loads after the first screen is ready. ---------- */
  let wanted = 0, lastScene = null;
  reel.muted = true;
  const seek = () => { if (reel.readyState < 1 || reel.seeking || Math.abs(reel.currentTime - wanted) < .055) return; reel.currentTime = wanted; };
  reel.addEventListener("seeked", () => { seek(); if (!reel.seeking) film.classList.add("ready"); });
  reel.addEventListener("loadeddata", () => { film.classList.add("ready"); seek(); });
  const keep = [];
  const loadRest = () => {
    ["/new/sunset-procession.webp", "/frame/lotus-frame-2.webp"].forEach((u) => { const i = new Image(); i.src = u; i.decode().catch(() => {}); keep.push(i); });
    $$("#goldWater img,#crossing img,#sunset img").forEach((i) => { i.loading = "eager"; i.decode().catch(() => {}); });
    fetch(MOVIE).then((r) => { if (!r.ok) throw Error(); return r.blob(); }).then((b) => { reel.src = URL.createObjectURL(b); }).catch(() => { reel.src = MOVIE; });
  };
  if (document.readyState === "complete") loadRest(); else addEventListener("load", loadRest, { once: true });

  /* ---------- Measurements, taken again whenever the page changes size ---------- */
  const G = {};
  let cards = [];
  function layout() {
    const vw = innerWidth, vh = innerHeight, y0 = scrollY, [IW, IH] = route.size;
    const sMin = Math.max(vw / IW, vh / IH), wide = vw >= 900 && vw / vh > 1.15;
    const stops = $$(".stop"), venue = $("#venue") || stops[stops.length - 1], finale = $("#thank-you"), passage = $("#passage");
    const start = stops[0].offsetTop - vh * .55;
    Object.assign(G, {
      vw, vh, wide, oy: vh * .025, docH: root.scrollHeight, introH: $("#top").offsetHeight,
      zMain: Math.max(sMin * 1.08, vh / (700 * IH / 941) * route.zoom * (wide ? .92 : 1)), zIntro: sMin * 1.04, zEnd: sMin * 1.1,
      tp: 66 + (parseFloat(getComputedStyle(root).getPropertyValue("--safe-top")) || 0), ay: wide ? .56 : .72,
      tStart: start, tEnd: Math.max(start + 1, venue.offsetTop + venue.offsetHeight / 2 - vh / 2), tFin: finale.offsetTop,
      finTop: finale.getBoundingClientRect().top + y0, porTop: $("#poruwa").offsetTop, passTop: passage.offsetTop, passH: passage.offsetHeight,
      dots: getComputedStyle($("#dots")).display !== "none",
    });
    cards = stops.map((sec) => { const r = sec.getBoundingClientRect(), g = $(".glass", sec); return { sec, g, h: g.offsetHeight, top: r.top + y0, bot: r.bottom + y0 }; });
  }

  let sailed = null;
  function river(y, h, p) {
    const journey = (y - G.passTop + h * .55) / (G.passH - h * .1), sail = clamp(journey, 0, 1);
    const mid = clamp((y - G.porTop + h * .5) / Math.max(1, G.tFin - G.porTop + h * .15), 0, 1), phase = y / h, travel = (phase - 2.4) * .38;
    water.style.transform = `translate3d(0,${((travel + 101) % 2 - 1) * 100}%,0)`;
    const free = sstep(-.08, .10, journey) * (1 - sstep(.64, .94, journey)), introRide = 1 - sstep(2.66, 3.4, phase), finish = sstep(G.tFin - h * .6, G.tFin, y);
    const lift = lerp(15 - 18 * sstep(.59, 1, p), 14, sstep(2.65, 3.42, phase)), offset = lerp(lerp(lift, 27 - 52 * sail, free), 17, finish);
    const size = lerp(.63, 1, Math.max(free, introRide));
    crossing.style.transform = `translate3d(calc(-50% + ${Math.sin(phase * 1.3) * 2.3}vw),calc(-50% + ${offset}svh),0) rotate(${Math.cos(phase * 1.3) * 3}deg) scale(${size})`;
    const second = mid > 0, opacity = second ? sstep(0, .2, mid) : 1 - sstep(.61, .85, p);
    put(film, "opacity", opacity.toFixed(3)); put(film, "visibility", opacity > 0 ? "visible" : "hidden");
    put(pond, "visibility", second && opacity >= 1 ? "hidden" : "visible");
    const past = p >= .7; if (past !== sailed) { sailed = past; root.classList.toggle("sailed", past); }
    put(film, "--ride-fade", sstep(.015, .12, p).toFixed(3)); put(film, "--approach", (1 + .11 * sstep(0, 1, mid)).toFixed(4));
    film.classList.toggle("second", second);
    if (opacity > 0 && !second) {
      wanted = 13.2 * Math.min(1, p / .8);
      if (lastScene !== second) { lastScene = second; film.classList.remove("ready"); }
      if (reel.readyState >= 2 && !reel.seeking && Math.abs(reel.currentTime - wanted) < .25) film.classList.add("ready");
      seek();
    }
  }

  /* ---------- Every frame ---------- */
  const t0 = performance.now();
  let lastNow = 0, bend = 0, turn = 0, camY = null, dotsAt = -1, ending = null;
  function frame(now) {
    requestAnimationFrame(frame); if (document.hidden) return;
    const dt = Math.min(.1, (now - (lastNow || now)) / 1000); lastNow = now;
    const sy = window.__sy = scrollY, { vw, vh, oy, tStart, tEnd, tFin, introH } = G, [, IH] = route.size;

    /* virtual boat and camera */
    const since = (ms) => ease(clamp((now - openAt) / ms, 0, 1));
    const arrive = openAt !== null ? since(2800) : waiting ? 0 : ease(clamp((now - t0) / 2600, 0, 1));
    const pd = clamp((sy - tStart) / (tEnd - tStart), 0, 1), s = sWait + arrive * (sStart - sWait) + (pd * .72 + ease(pd) * .28) * (S_END - sStart), c = boatAt(s);
    bend += (curvAt(s) - bend) * (1 - Math.exp(-dt * 1.8));
    const dock = sstep(.86, 1, pd), k1 = sstep(0, Math.max(1, introH - vh) * .7, sy), k2 = sstep(tFin - vh * .75, tFin + vh * .15, sy);
    const oz = openAt !== null ? lerp(openZoom, 1, since(3000)) : openZoom;
    const z = lerp(lerp(G.zIntro, G.zMain * lerp(.86, 1.26, bend) * (1 + .16 * dock), k1), G.zEnd, k2) * oz;
    turn += (clamp(-wrapA(thAt(s + 45) - thLong(s)) * 57.3 * .38, -4.5, 4.5) * (1 - k2) * k1 - turn) * (1 - Math.exp(-dt * 1.3));
    const ra = Math.abs(turn) * Math.PI / 180, hH = vh / (2 * z) * Math.cos(ra) + vw / (2 * z) * Math.sin(ra);
    const ty = clamp(c.y + c.ty * 55 * k1 * (1 - dock * .7) - (G.ay - .5) * vh / z, hH, IH - hH);
    camY = camY === null ? ty : camY + (ty - camY) * (1 - Math.exp(-dt * 4.5));
    const boatY = (c.y - camY) * z + vh / 2, boatR = route.boatLength * z * .34;

    put(progress, "--p", clamp(sy / Math.max(1, G.docH - vh), 0, 1).toFixed(4));
    if (G.dots && dotsAt !== (sy | 0)) {
      dotsAt = sy | 0; let act = -1;
      dots.forEach((d, i) => { if (d.target.getBoundingClientRect().top < vh * .55) act = i; });
      dots.forEach((d, i) => d.a.classList.toggle("on", i === act));
    }

    /* title */
    const heroK = clamp(sy / Math.max(1, introH - vh), 0, 1);
    river(sy, vh, heroK);
    put(hero, "opacity", (1 - sstep(.18, .62, heroK)).toFixed(3)); put(hero, "transform", `translate3d(0,${(-sstep(.18, .7, heroK) * 60).toFixed(1)}px,0)`);
    put(cue, "opacity", (1 - sstep(0, .1, heroK)).toFixed(3)); put(scrim, "opacity", (1 - sstep(.3, .75, heroK) * .85).toFixed(3));

    /* cards */
    const overlap = (a, b) => Math.max(0, Math.min(b, boatY + boatR) - Math.max(a, boatY - boatR));
    cards.forEach((o) => {
      const top = G.tp, room = Math.max(0, vh - top - o.h - 128);
      const op = clamp((vh * .52 - (o.top - sy)) / (vh * .3), 0, 1) * clamp((o.bot - sy - vh * .5) / (vh * .3), 0, 1);
      if (op > .02) {
        const up = overlap(top, top + o.h), low = overlap(top + room, top + room + o.h);
        if (G.wide || o.sec.id === "date") o.slot = 0;
        else if (o.slot == null || (o.slot === 0 && up > low + 30) || (o.slot === 1 && low > up + 30)) o.slot = up <= low ? 0 : 1;
        o.f = o.f == null ? o.slot : o.f + (o.slot - o.f) * (1 - Math.exp(-dt * 3.5));
      }
      const f = o.f || 0, key = op.toFixed(3) + "|" + f.toFixed(3); if (key === o.key) return; o.key = key;
      o.g.style.setProperty("--op", op.toFixed(3)); o.g.style.setProperty("--ty", ((1 - op) * 46 + f * room).toFixed(1) + "px");
      o.g.style.setProperty("--sc", (.95 + .05 * op).toFixed(3)); o.g.style.visibility = op < .02 ? "hidden" : "visible";
    });

    /* ending */
    const end = sy > G.porTop - vh * .2; if (end !== ending) { ending = end; document.body.classList.toggle("ending", end); }
    const op = clamp((vh * .75 - (G.finTop - sy)) / (vh * .35), 0, 1);
    put(closing, "opacity", op.toFixed(3)); put(closing, "transform", `translate3d(0,${((1 - op) * 40).toFixed(1)}px,0)`); put(closing, "visibility", op < .02 ? "hidden" : "visible");
  }

  /* slow devices get a lighter version (?lite=1 forces it) */
  const lite = () => { root.classList.add("lite"); layout(); };
  function probe() {
    if (reduce || root.classList.contains("lite")) return;
    const times = []; let last = performance.now();
    requestAnimationFrame(function f(n) {
      times.push(n - last); last = n;
      if (times.length < 80) return void requestAnimationFrame(f);
      times.sort((a, b) => a - b);
      if (times[40] > 26 || navigator.deviceMemory <= 2 || navigator.connection?.saveData) lite();
    });
  }

  function fallingPetals() {
    if (reduce) return;
    const total = innerWidth < 700 ? 9 : 16;
    for (let i = 0; i < total; i++) {
      const im = new Image(), x = Math.random() * innerWidth, duration = 9000 + Math.random() * 7000;
      im.src = PETALS[i % PETALS.length]; im.alt = ""; im.style.width = 20 + Math.random() * 22 + "px"; $("#petals").append(im);
      im.animate([
        { transform: `translate(${x}px,-60px) rotate(0deg)`, opacity: .9 },
        { transform: `translate(${x + (Math.random() - .3) * 240}px,${innerHeight + 60}px) rotate(${200 + Math.random() * 360}deg)`, opacity: .9 },
      ], { duration, delay: -Math.random() * duration, iterations: Infinity });
    }
  }

  layout(); fallingPetals();
  if (params.get("lite") === "1") lite();
  let timer; const relayout = () => { clearTimeout(timer); timer = setTimeout(layout, 120); };
  addEventListener("resize", relayout); addEventListener("load", relayout);
  addEventListener("orientationchange", () => setTimeout(layout, 300));
  document.fonts?.ready.then(layout);
  new ResizeObserver(relayout).observe($("#main"));
  requestAnimationFrame(frame); setTimeout(probe, 2500);
}
