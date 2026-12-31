import type { Kind } from "./store";

// Drawn in code, so the sketch has real artwork without stock photos and
// weighs almost nothing. Coordinates are rounded so server and client agree.
const r = (n: number) => Math.round(n * 10) / 10;
const polar = (radius: number, deg: number) => {
  const a = (deg * Math.PI) / 180;
  return [r(radius * Math.cos(a)), r(radius * Math.sin(a))];
};

const NOODLES = Array.from({ length: 26 }, (_, i) => {
  const [x1, y1] = polar(134, i * 13.8 + 8);
  const [x2, y2] = polar(134, i * 13.8 + 150 + (i % 5) * 9);
  const [cx, cy] = polar(70 + (i % 4) * 22, i * 47);
  return `M${x1} ${y1}Q${cx} ${cy} ${x2} ${y2}`;
});

function Bowl() {
  return (
    <svg viewBox="-200 -200 400 400" className="size-full">
      <g className="sketch-spin">
        <circle r="190" fill="#14213D" />
        <circle r="178" fill="none" stroke="#FFE9C9" strokeWidth="3" strokeDasharray="14 9" />
        <circle r="160" fill="#FFE9C9" />
        <circle r="150" fill="#E8871E" />
        <g fill="none" strokeLinecap="round">
          {NOODLES.map((d, i) => <path key={i} d={d} stroke={i % 3 ? "#FFD98A" : "#FBC65B"} strokeWidth="9" />)}
        </g>
        {/* egg */}
        <g transform="translate(-52 -48) rotate(-20)">
          <ellipse rx="50" ry="41" fill="#FFF8EA" />
          <circle cx="4" r="23" fill="#F26B1D" />
          <circle cx="-3" cy="-7" r="6" fill="#FFB36B" />
        </g>
        {/* chilli and spring onion */}
        <path d="M22 78Q70 92 104 42" fill="none" stroke="#C8321F" strokeWidth="17" strokeLinecap="round" />
        <path d="M100 48Q108 36 104 24" fill="none" stroke="#2F7D3B" strokeWidth="7" strokeLinecap="round" />
        {[[52, -62], [78, -30], [36, -22], [-20, 62], [-62, 48], [8, 20], [92, -72]].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r={i % 2 ? 11 : 14} fill="none" stroke={i % 2 ? "#5FA84A" : "#2F7D3B"} strokeWidth="7" />
        ))}
      </g>
      <g stroke="#2B1208" strokeWidth="11" strokeLinecap="round">
        <path d="M60 60L195 -150" /><path d="M88 74L215 -128" />
      </g>
    </svg>
  );
}

const STRANDS = Array.from({ length: 44 }, (_, i) => {
  const o = i * 7.4;
  return `M${r(120 + o * 0.9)} -40C${r(330 - o * 0.7)} ${r(70 + o * 0.35)} ${r(-60 + o * 1.25)} ${r(230 + o * 0.12)} ${r(150 + o * 0.62)} 460`;
});

function Hair() {
  return (
    <svg viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice" className="size-full">
      <g fill="none" strokeWidth="5.4" strokeLinecap="round" className="sketch-sway">
        {STRANDS.map((d, i) => (
          <path key={i} d={d} stroke={["#F4B79A", "#E98E73", "#FFD9C2", "#C9614F"][(i * 7) % 4]} />
        ))}
      </g>
    </svg>
  );
}

function Tooth() {
  return (
    <svg viewBox="0 0 400 400" className="size-full">
      <circle cx="200" cy="200" r="188" fill="#2F6BFF" />
      <g className="sketch-float">
        <path d="M200 98C168 74 98 72 92 144C87 196 112 218 122 262C130 298 132 338 156 338C184 338 174 262 200 262C226 262 216 338 244 338C268 338 270 298 278 262C288 218 313 196 308 144C302 72 232 74 200 98Z" fill="#fff" />
        <path d="M124 138C126 116 142 106 160 108" fill="none" stroke="#C9DBFF" strokeWidth="13" strokeLinecap="round" />
        <circle cx="168" cy="172" r="9" fill="#0B2A6B" /><circle cx="232" cy="172" r="9" fill="#0B2A6B" />
        <path d="M172 200Q200 228 228 200" fill="none" stroke="#0B2A6B" strokeWidth="9" strokeLinecap="round" />
      </g>
    </svg>
  );
}

function Wheel() {
  return (
    <svg viewBox="-200 -200 400 400" className="size-full">
      <g className="sketch-spin">
        <circle r="180" fill="none" stroke="#111" strokeWidth="38" strokeDasharray="17 6.5" />
        <circle r="168" fill="#111" />
        <circle r="116" fill="#F4F1E6" />
        <circle r="104" fill="#111" />
        {[0, 72, 144, 216, 288].map((a) => (
          <g key={a} transform={`rotate(${a})`}>
            <path d="M-15 -22L-25 -104H25L15 -22Z" fill="#F4F1E6" />
            <circle cy="-33" r="4.5" fill="#111" />
          </g>
        ))}
        <circle r="25" fill="#FFC400" stroke="#111" strokeWidth="5" />
        <path d="M-142 -44A149 149 0 0 1 -44 -142" fill="none" stroke="#FFC400" strokeWidth="7" strokeLinecap="round" />
      </g>
    </svg>
  );
}

export const ART: Record<Kind, () => React.JSX.Element> = { restaurant: Bowl, salon: Hair, clinic: Tooth, garage: Wheel };
