import type { CSSProperties } from "react";


/* light on the water and lanterns of the sunset picture, in percentages of the portrait */
type Light = [x: number, y: number, w: number, h: number, i: number];
const LIGHTS: Light[] = [
  [17, 25.8, 17, 13, 1],
  [14.5, 61.5, 10, 8, 2],
  [79, 59.3, 10, 8, 3],
  ...Array.from({ length: 34 }, (_, i): Light => [
    (i % 2 ? 72 : 12) + ((i * 13) % 16), 33 + ((i * 7) % 19), 2 + (i % 5), 0.23 + (i % 3) * 0.09, i,
  ]),
];
const n = (v: number) => +v.toFixed(3);

const lightStyle = ([x, y, w, h, i]: Light) => ({
  left: `${x}%`, top: `${y}%`, width: `${w}%`, height: `${n(h)}%`,
  "--period": `${n(1.1 + (i % 7) * 0.23)}s`, animationDelay: `-${n(i * 0.71)}s`,
}) as CSSProperties;

const moteStyle = (i: number) => {
  const size = `${n(1 + (i % 3) * 0.6)}px`;
  return {
    pointerEvents: "none", zIndex: 4, left: `${(i * 37) % 100}%`, top: `${(i * 61) % 100}%`, width: size, height: size,
    "--t": `${5 + (i % 6)}s`, animationDelay: `-${n(i * 0.77)}s`,
  } as CSSProperties;
};

function Oar({ side, src }: { side: "l" | "r"; src: string }) {
  return (
    <div className={`row-oar ${side}`} aria-hidden="true">
      <b /><b className="swirl" />
      <div className="arm"><img src={src} alt="" /><img className="wet" src={src} alt="" /></div>
    </div>
  );
}

/* The pictures behind the cards. lib/scene moves them as the guest scrolls. */
export function Stage() {
  return (
    <div className="stage" id="stage" aria-hidden="true">
      <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
        <filter id="wowRipple" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.008 0.045" numOctaves="2" seed="3" result="n">
            <animate attributeName="baseFrequency" dur="14s" values="0.008 0.045;0.011 0.06;0.008 0.045" repeatCount="indefinite" />
          </feTurbulence>
          <feDisplacementMap in="SourceGraphic" in2="n" scale="14" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </svg>

      <div id="goldPond">
        <div id="goldWater">
          <img src={`/new/lake-b.webp`} alt="" decoding="async" />
          <img src={`/new/lake-a.webp`} alt="" decoding="async" />
          <img src={`/new/lake-b.webp`} alt="" decoding="async" />
        </div>
        <div className="wow-glint" aria-hidden="true" />
        <div id="crossing">
          <svg viewBox="0 0 100 150">
            <defs><path id="bowWave" d="M50 1 Q11 38 15 86 T42 154 M50 1 Q89 38 85 86 T58 154" /></defs>
            <use href="#bowWave" />
            <use href="#bowWave" transform="translate(-5 4) scale(1.1 1)" />
          </svg>
          <Oar side="l" src={`/lotus-left.webp`} />
          <Oar side="r" src={`/lotus-right.webp`} />
          <img src={`/new/boat-couple.webp`} alt="" decoding="async" />
        </div>
      </div>

      <div id="film">
        <img src={`/new/ride-first.webp`} alt="" fetchPriority="high" decoding="async" />
        <div id="sunset">
          <img className="arrival" src={`/new/sunset-procession.webp`} alt="" loading="lazy" decoding="async" />
          {LIGHTS.map((light, k) => <i key={k} style={lightStyle(light)} />)}
        </div>
        <video muted playsInline preload="auto" disablePictureInPicture poster={`/new/ride-first.webp`} />
      </div>

      <div className="sun" />
      <div className="scrim" id="scrim" />
      {Array.from({ length: 34 }, (_, k) => <i key={k} className="mote" style={moteStyle(k + 1)} />)}
    </div>
  );
}
