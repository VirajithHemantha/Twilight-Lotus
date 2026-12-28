"use client";

import { useEffect, useState } from "react";

const pad = (n: number) => String(n).padStart(2, "0");

export function Countdown({ date }: { date: string }) {
  const [left, setLeft] = useState<number | null>(null); // seconds; unknown until the guest's browser takes over

  useEffect(() => {
    const target = new Date(date).getTime();
    const tick = () => setLeft(Math.floor((target - Date.now()) / 1000));
    tick();
    const timer = setInterval(tick, 1000);
    return () => clearInterval(timer);
  }, [date]);

  const s = Math.max(0, left ?? 0);
  const units: [string, number][] = [
    ["days", Math.floor(s / 86400)],
    ["hours", Math.floor((s % 86400) / 3600)],
    ["minutes", Math.floor((s % 3600) / 60)],
    ["seconds", s % 60],
  ];
  return (
    <div id="cdWrap" hidden={left !== null && left < 0}>
      <div className="fine" />
      <div className="countdown" id="countdown">
        {units.map(([unit, value]) => (
          <div key={unit}><strong id={unit}>{pad(value)}</strong><span>{unit}</span></div>
        ))}
      </div>
    </div>
  );
}
