import { Anton, Figtree, Gloock, Italiana, Prompt } from "next/font/google";
import { cn } from "@/lib/utils";
import { ART } from "./art";
import type { Kind, Sketch } from "./store";

// Each sketch gets its own typeface, so the four never look like one template
// in four colours. None are preloaded: they must not compete with the headline.
const gloock = Gloock({ weight: "400", subsets: ["latin"], preload: false });
const italiana = Italiana({ weight: "400", subsets: ["latin"], preload: false });
const figtree = Figtree({ weight: ["500", "800"], subsets: ["latin"], preload: false });
const anton = Anton({ weight: "400", subsets: ["latin"], preload: false });
const prompt = Prompt({ weight: ["500", "700"], subsets: ["thai", "latin"], preload: false });

type Copy = { line: string; cta: string; nav: string[]; strip: string[] };
type Theme = {
  font: string;
  /** average glyph width in em, used to fit the name to the page */
  glyph: number;
  upper?: boolean;
  bg: string; fg: string; btn: string; btnFg: string; strip: string; stripFg: string;
  en: Copy; th: Copy;
};

const THEMES: Record<Kind, Theme> = {
  restaurant: {
    font: gloock.className, glyph: 0.56,
    bg: "#C8321F", fg: "#FFE9C9", btn: "#FFE9C9", btnFg: "#7A1509", strip: "#14213D", stripFg: "#FFE9C9",
    en: { line: "Made fresh, one bowl at a time.", cta: "Book a table", nav: ["Menu", "Gallery", "Find us"], strip: ["See the menu", "Order on LINE", "Get directions"] },
    th: { line: "อร่อยทุกชาม ทำสดทุกวัน", cta: "จองโต๊ะ", nav: ["เมนู", "แกลเลอรี", "แผนที่"], strip: ["ดูเมนู", "สั่งผ่าน LINE", "เส้นทาง"] },
  },
  salon: {
    font: italiana.className, glyph: 0.53,
    bg: "#35172F", fg: "#FFDCC8", btn: "#F4B79A", btnFg: "#35172F", strip: "#F4B79A", stripFg: "#35172F",
    en: { line: "Hair that moves the way you do.", cta: "Book a chair", nav: ["Services", "Stylists", "Prices"], strip: ["Cut and colour", "Meet the stylists", "Pick a time"] },
    th: { line: "ผมสวย มั่นใจทุกวัน", cta: "จองคิว", nav: ["บริการ", "ช่างผม", "ราคา"], strip: ["ตัดและทำสี", "ทีมช่างผม", "เลือกเวลา"] },
  },
  clinic: {
    font: figtree.className, glyph: 0.6,
    bg: "#D9E6FF", fg: "#0B2A6B", btn: "#0B2A6B", btnFg: "#FFFFFF", strip: "#FFFFFF", stripFg: "#0B2A6B",
    en: { line: "A calmer trip to the dentist.", cta: "Make an appointment", nav: ["Treatments", "Dentists", "Contact"], strip: ["Check-ups", "Clear prices", "Book online"] },
    th: { line: "ทำฟันอย่างสบายใจ", cta: "นัดหมาย", nav: ["การรักษา", "ทันตแพทย์", "ติดต่อ"], strip: ["ตรวจฟัน", "ราคาชัดเจน", "จองออนไลน์"] },
  },
  garage: {
    font: anton.className, glyph: 0.47, upper: true,
    bg: "#FFC400", fg: "#111111", btn: "#111111", btnFg: "#FFC400", strip: "#111111", stripFg: "#FFC400",
    en: { line: "Drive in worried. Drive out sorted.", cta: "Get a quote", nav: ["Repairs", "Tyres", "Call"], strip: ["Service and repair", "Quote on LINE", "Open in Maps"] },
    th: { line: "ซ่อมไว ขับต่อได้เลย", cta: "ขอใบเสนอราคา", nav: ["ซ่อม", "ยาง", "โทร"], strip: ["ซ่อมและบำรุง", "ขอราคาทาง LINE", "เปิดแผนที่"] },
  },
};

export const themeOf = (kind: Kind) => THEMES[kind];

// Sized entirely in cqw: one component fills the laptop, the phone or anything
// else, and always looks like a scaled page rather than a reflowed one.
export function SketchSite({ sketch, phone }: { sketch: Sketch; phone?: boolean }) {
  const t = THEMES[sketch.kind];
  const copy = t[sketch.lang];
  const name = sketch.name.trim() || (sketch.lang === "th" ? "ร้านของคุณ" : "Your Business");
  const words = name.split(/\s+/);
  const longest = Math.max(...words.map((w) => w.length));
  const [maxSize, width, height] = phone ? [20, 86, 50] : [11, 41, 26];
  const size = Math.min(maxSize, width / (longest * t.glyph), height / words.length);
  const Art = ART[sketch.kind];
  const thai = sketch.lang === "th" ? prompt.className : "";
  const display = /[\u0E00-\u0E7F]/.test(name) ? prompt.className : t.font;

  return (
    <div className={cn("absolute inset-0 overflow-hidden", t.font, thai)} style={{ background: t.bg, color: t.fg }}>
      {/* The laptop copy starts at 15cqw because the phone overlaps that corner */}
      <div
        className={cn(
          "absolute",
          sketch.kind === "salon"
            ? phone ? "inset-x-0 top-0 h-[40%]" : "inset-y-0 right-0 w-[50%]"
            : phone ? "size-[76cqw] -right-[16cqw] top-[16cqw]" : "size-[48cqw] -right-[4cqw] top-[6cqw]"
        )}
      >
        <Art />
      </div>

      <div className={cn("absolute inset-x-0 top-0 flex items-center justify-between", phone ? "p-[6cqw] pt-[12cqw] text-[5cqw]" : "px-[15cqw] py-[2.4cqw] text-[1.55cqw]")}>
        <span className={cn(display, t.upper && "uppercase", phone ? "text-[6cqw]" : "text-[2.1cqw]", "max-w-[60%] truncate")}>{name}</span>
        {phone ? (
          <span className="grid gap-[1.4cqw]">{[0, 1].map((i) => <span key={i} className="block h-[0.9cqw] w-[8cqw]" style={{ background: t.fg }} />)}</span>
        ) : null}
      </div>
      {!phone ? (
        <div className="absolute left-[42cqw] top-[2.6cqw] flex gap-[2.4cqw] text-[1.5cqw]">
          {copy.nav.map((n) => <span key={n}>{n}</span>)}
        </div>
      ) : null}

      <div className={cn("absolute", phone ? "inset-x-[6cqw] bottom-[32cqw]" : "left-[15cqw] bottom-[10.5cqw] w-[44cqw]")}>
        <p
          className={cn(display, t.upper && "uppercase", "[overflow-wrap:anywhere]")}
          style={{ fontSize: `${size}cqw`, lineHeight: t.upper ? 1.02 : 0.98, letterSpacing: t.upper ? "-0.01em" : "-0.02em", fontWeight: sketch.kind === "clinic" ? 800 : undefined }}
        >
          {words.map((w, i) => <span key={i} className="block">{w}</span>)}
        </p>
        <div className={cn("flex", phone ? "mt-[5cqw] flex-col items-start gap-[5cqw]" : "mt-[2.2cqw] items-center gap-[2.4cqw]")}>
          <span className={cn("whitespace-nowrap", phone ? "order-2 px-[6cqw] py-[3.6cqw] text-[5cqw]" : "px-[2.2cqw] py-[1.2cqw] text-[1.7cqw]", sketch.kind !== "garage" && "rounded-full")} style={{ background: t.btn, color: t.btnFg }}>
            {copy.cta}
          </span>
          <span className={cn("leading-[1.25] text-balance", phone ? "text-[6cqw]" : "text-[1.95cqw]")}>{copy.line}</span>
        </div>
      </div>

      <div
        className={cn("absolute inset-x-0 bottom-0 grid items-center", phone ? "h-[22cqw] grid-cols-2 px-[6cqw] text-[4.6cqw]" : "h-[7cqw] grid-cols-3 pl-[15cqw] pr-[3cqw] text-[1.7cqw]")}
        style={{ background: t.strip, color: t.stripFg }}
      >
        {copy.strip.slice(0, phone ? 2 : 3).map((s) => <span key={s} className="flex items-center gap-[0.6em]">{s}<span className="opacity-70">→</span></span>)}
      </div>
    </div>
  );
}

// What shows for the moment before the paint line passes.
export function Wireframe({ phone }: { phone?: boolean }) {
  const bar = "absolute bg-[#26332B]";
  return (
    <div className="absolute inset-0 bg-[#131C17]">
      <span className={cn(bar, phone ? "left-[6cqw] top-[12cqw] h-[5cqw] w-[36cqw]" : "left-[3.5cqw] top-[2.6cqw] h-[1.8cqw] w-[14cqw]")} />
      <span className={cn(bar, "rounded-full", phone ? "right-[-24cqw] top-[24cqw] size-[90cqw]" : "right-[2cqw] top-[8cqw] size-[42cqw]")} />
      <span className={cn(bar, phone ? "left-[6cqw] bottom-[74cqw] h-[16cqw] w-[80cqw]" : "left-[3.5cqw] bottom-[28cqw] h-[9cqw] w-[44cqw]")} />
      <span className={cn(bar, phone ? "left-[6cqw] bottom-[54cqw] h-[16cqw] w-[60cqw]" : "left-[3.5cqw] bottom-[17cqw] h-[9cqw] w-[34cqw]")} />
      <span className={cn(bar, phone ? "inset-x-0 bottom-0 h-[22cqw]" : "inset-x-0 bottom-0 h-[7cqw]")} />
    </div>
  );
}
