"use client";

import { useSyncExternalStore } from "react";

export const KINDS = ["restaurant", "salon", "clinic", "garage"] as const;
export type Kind = (typeof KINDS)[number];
export type Lang = "en" | "th";
export type Sketch = { name: string; kind: Kind; lang: Lang };

// What the visitor sketched in the hero. Kept in memory (it survives moving
// between pages, not a reload) so the booking section can greet the business
// by name and put it in the call notes.
let state: Sketch = { name: "", kind: "restaurant", lang: "en" };
const initial = state;
const listeners = new Set<() => void>();

export function setSketch(patch: Partial<Sketch>) {
  state = { ...state, ...patch };
  listeners.forEach((fn) => fn());
}

const subscribe = (fn: () => void) => {
  listeners.add(fn);
  return () => { listeners.delete(fn); };
};

export const useSketch = () => useSyncExternalStore(subscribe, () => state, () => initial);
