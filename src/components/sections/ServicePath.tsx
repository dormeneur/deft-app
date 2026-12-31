"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { useMotionValueEvent, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { ART } from "./service-art";

type Point = [number, number];
// One stretch of the line: the way to a stop, then the drawing at it. `y` is
// where the pen starts, reaches the drawing and leaves it, in page pixels.
type Leg = { d: string; way: string; y: [number, number, number]; top: number };

const n = (v: number) => Math.round(v * 10) / 10;
const p = ([x, y]: Point) => `${n(x)} ${n(y)}`;

const heading = (a: Point, b: Point): Point => {
  const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
  return [(b[0] - a[0]) / l, (b[1] - a[1]) / l];
};
const ahead = ([x, y]: Point, [dx, dy]: Point, by: number): Point => [x + dx * by, y + dy * by];

// Moves a drawing from its 400 x 300 box to where it sits on the page.
function place(line: string, x: number, y: number, s: number) {
  const ends: Point[] = [];
  let at: Point = [0, 0];
  let first: Point | undefined; // the two handles that say which way the
  let last: Point = [0, 0]; //     line is heading as it enters and leaves
  const d = line.replace(/([MLHVCQA])([^MLHVCQA]*)/g, (_, c: string, rest: string) => {
    const v = rest.trim().split(/[\s,]+/).map(Number);
    const from = at, curve = c === "C" || c === "Q";
    if (c === "H") at = [x + v[0] * s, at[1]];
    else if (c === "V") at = [at[0], y + v[0] * s];
    else at = [x + v[v.length - 2] * s, y + v[v.length - 1] * s];
    ends.push(at);
    if (c !== "M") {
      first ??= curve ? [x + v[0] * s, y + v[1] * s] : at;
      last = curve ? [x + v[v.length - 4] * s, y + v[v.length - 3] * s] : from;
    }
    if (c === "H" || c === "V") return `L${p(at)}`;
    if (c === "A") return `A${n(v[0] * s)} ${n(v[1] * s)} ${v[2]} ${v[3]} ${v[4]} ${p(at)}`;
    return c + v.map((k, i) => n(i % 2 ? y + k * s : x + k * s)).join(" ");
  });
  const from = ends[0], to = ends[ends.length - 1];
  return { d: d.replace(/^M[^A-Z]*/, ""), from, to, enter: heading(from, first ?? to), exit: heading(last, to) };
}

// Reads where everything landed and plans the whole line through it.
function plan(root: HTMLElement): Leg[] {
  const base = root.getBoundingClientRect();
  const box = (el: Element) => {
    const r = el.getBoundingClientRect();
    return { l: r.left - base.left, t: r.top - base.top, r: r.right - base.left, b: r.bottom - base.top, w: r.width, h: r.height };
  };
  const wide = matchMedia("(min-width: 768px)").matches;
  const start = box(root.querySelector("[data-start]")!);
  let at: Point = [start.l + 3, start.b + 28];
  let floor = at[1]; // lowest text the line has to clear before it may cross over
  let last = at[1];
  let side = "left";
  let going: Point = [0, 1];

  return [...root.querySelectorAll<HTMLElement>("[data-stop]")].map((stop, i) => {
    const target = box(stop.querySelector("[data-target]")!);
    const right = stop.dataset.side === "right";
    const near = side === "right" || i === 0 ? 3 : base.width - 3;
    // On a phone, down the margin beside the text before crossing over
    const turn = Math.min(at[1] + 46, floor);
    const down = i === 0 ? "" : `C${p(ahead(at, going, Math.abs(at[0] - near) * 0.6))} ${p([near, at[1] + 4])} ${p([near, turn])}L${p([near, floor])}`;
    let to: Point, leave: Point, enter: Point, exit: Point, drawn: string, way: string;

    if (ART[i]) {
      const a = place(ART[i].line, target.l, target.t, target.w / 400);
      ({ from: to, to: leave, enter, exit, d: drawn } = a);
      if (wide || i === 0) {
        const pull = wide ? Math.max(60, Math.abs(to[0] - at[0]) * 0.75) : 70;
        way = `C${p(ahead(at, going, pull))} ${p(ahead(to, enter, -pull))} ${p(to)}`;
      } else {
        const far = right ? 3 : base.width - 3, y1 = Math.min(to[1] - 20, target.t + 8), y2 = Math.max(y1, to[1] - 48); // cross above the drawing
        way = `${down}C${p([near, floor + 52])} ${p([far, y1 - 58])} ${p([far, y1])}L${p([far, y2])}C${p([far, to[1] - 2])} ${p(ahead(to, enter, -Math.abs(to[0] - far) * 0.6))} ${p(to)}`;
      }
    } else {
      // The last stop: once around the button, kept clear of the text above it
      const g = 9, l = target.l - g, t = target.t - g, r = target.r + g, b = target.b + g, k = (b - t) / 2;
      const over = `A${n(k)} ${n(k)} 0 0 0 ${p([l + k, b])}`, under = `A${n(k)} ${n(k)} 0 0 0 ${p([r - k, t])}`;
      enter = exit = [0, 1];
      if (wide) {
        const x = at[0] - 70;
        to = leave = [r - k, t];
        way = `C${p([x + 20, at[1]])} ${p([x, at[1] + 20])} ${p([x, at[1] + 80])}L${p([x, t - 80])}C${p([x, t - 20])} ${p([x - 30, t])} ${p([x - 80, t])}L${p(to)}`;
        drawn = `L${p([l + k, t])}${over}L${p([r - k, b])}${under}`;
      } else {
        to = leave = [l + k, b];
        way = `${down}L${p([near, b - 34])}C${p([near, b - 8])} ${p([near + 12, b])} ${p(to)}`;
        drawn = `L${p([r - k, b])}${under}L${p([l + k, t])}${over}`;
      }
    }
    const y: Leg["y"] = [last, Math.max(last + 40, to[1]), 0];
    y[2] = Math.max(y[1] + 120, ART[i] ? leave[1] : target.b);
    const top = Math.min(at[1], to[1]) - 20;
    const leg = { d: `M${p(at)}${way}${drawn}`, way: `M${p(at)}${way}`, y, top };
    at = leave; going = exit; last = y[2]; side = right ? "right" : "left";
    floor = box(stop).b + (wide ? 0 : 4);
    return leg;
  });
}

// One unbroken line that winds past every stop and draws each service as it
// goes, tied to the scroll position. Text is ordinary markup and never waits
// for it. Reduced motion gets the finished line, standing still.
export function ServicePath({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const pen = useRef<HTMLSpanElement>(null);
  const lines = useRef<(SVGPathElement | null)[]>([]);
  const lengths = useRef<[number, number][]>([]);
  const [legs, setLegs] = useState<Leg[]>([]);
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  // Takes the steps out of a mouse wheel or a flick
  const smooth = useSpring(scrollY, { stiffness: 170, damping: 32, mass: 0.6 });

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    let was = "";
    const ro = new ResizeObserver(() => {
      const next = plan(el), key = next.map((l) => l.d).join();
      if (key !== was) { was = key; setLegs(next); }
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const draw = useCallback((scroll: number) => {
    const el = root.current;
    if (!el || !legs.length || reduce) return;
    const box = el.getBoundingClientRect();
    // The pen rides about two thirds of the way down the screen
    const y = scroll - (box.top + window.scrollY) + innerHeight * 0.66;
    const stops = el.querySelectorAll<HTMLElement>("[data-stop] [data-target]");
    let head = -1, reached = 0;
    legs.forEach((leg, i) => {
      const line = lines.current[i];
      if (!line) return;
      const [way, all] = lengths.current[i];
      const [a, b, c] = leg.y;
      const done = y <= a ? 0 : y >= c ? all : y < b ? ((y - a) / (b - a)) * way : way + ((y - b) / (c - b)) * (all - way);
      if (done > 0) head = i;
      line.style.strokeDashoffset = String(all - done);
      line.style.visibility = done > 0 ? "visible" : "hidden"; // a round cap would leave a dot
      stops[i]?.toggleAttribute("data-on", y >= c - 30);
      if (i === head) reached = done;
    });
    if (head >= 0 && pen.current) {
      const at = lines.current[head]!.getPointAtLength(reached);
      pen.current.style.transform = `translate(${at.x}px, ${at.y}px)`;
    }
    if (pen.current) pen.current.style.opacity = head < 0 || y >= legs[legs.length - 1].y[2] ? "0" : "1";
  }, [legs, reduce]);

  useEffect(() => {
    if (!legs.length || reduce) return;
    lengths.current = legs.map((leg, i) => {
      const line = lines.current[i]!, way = document.createElementNS("http://www.w3.org/2000/svg", "path");
      way.setAttribute("d", leg.way);
      const all = line.getTotalLength();
      line.style.strokeDasharray = `${all} ${all + 10}`;
      return [way.getTotalLength(), all];
    });
    root.current!.dataset.live = "";
    smooth.jump(window.scrollY);
    draw(window.scrollY);
  }, [legs, reduce, draw, smooth]);

  useMotionValueEvent(smooth, "change", draw);

  return (
    <div ref={root} className="path-stops">
      {legs.map((leg, i) => (
        // One small drawing per leg, so a phone only repaints the leg being drawn
        <svg key={i} aria-hidden="true" className="path-line" width="100%" height={leg.y[2] - leg.top + 40} style={{ top: leg.top }}>
          <path ref={(el) => { lines.current[i] = el; }} d={leg.d} transform={`translate(0 ${-leg.top})`} />
        </svg>
      ))}
      {children}
      <span ref={pen} aria-hidden="true" className="path-pen" style={{ opacity: 0 }} />
    </div>
  );
}
