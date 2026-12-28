"use client";

import { useEffect } from "react";

let started = false; // the scene lives as long as the page; React's double-run in development must not start it twice

export function SceneRunner() {
  useEffect(() => {
    if (started) return;
    started = true;
    void import("@/lib/scene").then((scene) => scene.start());
  }, []);
  return null;
}
