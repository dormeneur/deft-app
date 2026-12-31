import type { ReactNode } from "react";

// One drawing per service, in the order of CONTENT.en.capabilities.items.
//
// `line` is what the path draws on its way past: one unbroken stroke in a
// 400 x 300 box, absolute commands only. Odd stops sit on the right, so their
// line comes in at the top left and leaves at the bottom left; even stops are
// the other way round. `fill` is what appears once the outline is finished.
// Each child of `fill` pops in after the one before it.
export const ART: { line: string; fill: ReactNode }[] = [
  {
    // A browser window, with the hills of its own hero picture
    line: "M40 70 H380 V38 Q380 20 362 20 H58 Q40 20 40 38 V252 Q40 270 58 270 H362 Q380 270 380 252 V70 C380 150 320 100 270 150 C230 190 200 226 150 186 C110 154 80 190 40 226",
    fill: (
      <>
        <path d="M40 70H380V38Q380 20 362 20H58Q40 20 40 38Z" className="art-mid" />
        <path d="M380 70C380 150 320 100 270 150C230 190 200 226 150 186C110 154 80 190 40 226V252Q40 270 58 270H362Q380 270 380 252Z" className="art-deep" />
        <circle cx="128" cy="122" r="26" className="art-pale" />
        <g className="art-pale"><circle cx="64" cy="45" r="5" /><circle cx="82" cy="45" r="5" /><circle cx="100" cy="45" r="5" /></g>
        <rect x="256" y="212" width="96" height="34" rx="17" className="art-green" />
      </>
    ),
  },
  {
    // A magnifying glass over search results, yours on top
    line: "M400 40 C340 20 250 18 180 18 A104 104 0 0 0 180 226 A104 104 0 0 0 180 18 A104 104 0 0 0 106.5 195.5 A104 104 0 0 0 253.5 195.5 L318 260 C334 276 360 276 400 264",
    fill: (
      <>
        <circle cx="180" cy="122" r="101" className="art-mid" />
        <g><rect x="112" y="74" width="136" height="32" rx="7" className="art-green" /><circle cx="130" cy="90" r="6" className="art-ink" /></g>
        <rect x="104" y="118" width="116" height="16" rx="5" className="art-soft" />
        <rect x="112" y="146" width="132" height="16" rx="5" className="art-soft" />
        <rect x="132" y="174" width="72" height="16" rx="5" className="art-soft" />
      </>
    ),
  },
  {
    // Code
    line: "M40 30 C90 6 142 34 116 66 L44 150 L116 234 C134 256 160 262 170 228 L226 60 C236 26 266 40 286 66 L358 150 L286 234 C236 296 120 300 40 276",
    fill: (
      <>
        <path d="M116 66L44 150L116 234" className="art-code" />
        <path d="M170 228L226 60" className="art-code" />
        <path d="M286 66L358 150L286 234" className="art-code" />
      </>
    ),
  },
  {
    // A chat bubble with a voice in it, and the answer
    line: "M400 40 C366 40 350 46 350 66 V160 Q350 198 312 198 H160 L104 246 L112 198 H88 Q50 198 50 160 V62 Q50 24 88 24 H312 Q350 24 350 62 V84 C350 132 322 132 308 100 C294 66 270 66 256 100 C242 134 218 134 204 100 C190 66 166 66 152 100 C138 134 128 78 104 84 C70 94 74 160 120 160 H400",
    fill: (
      <>
        <path d="M88 24Q50 24 50 62V160Q50 198 88 198H112L104 246L160 198H312Q350 198 350 160V62Q350 24 312 24Z" className="art-deep" />
        <g>
          <path d="M214 218H336Q354 218 354 236V262Q354 280 336 280H214Q196 280 196 262V236Q196 218 214 218Z" className="art-green" />
          <g className="art-ink art-type"><circle cx="247" cy="249" r="7" /><circle cx="275" cy="249" r="7" /><circle cx="303" cy="249" r="7" /></g>
        </g>
      </>
    ),
  },
  {
    // Loose data combed into rows
    line: "M40 34 H340 Q374 34 374 64 Q374 94 340 94 H74 Q40 94 40 124 Q40 154 74 154 H340 Q374 154 374 184 Q374 214 340 214 H74 Q40 214 40 244 C40 268 24 280 0 284",
    fill: (
      <>
        <g><rect x="70" y="50" width="60" height="28" rx="6" className="art-green" /><rect x="142" y="50" width="104" height="28" rx="6" className="art-soft" /><rect x="258" y="50" width="78" height="28" rx="6" className="art-soft" /></g>
        <g><rect x="74" y="110" width="56" height="28" rx="6" className="art-green" /><rect x="142" y="110" width="104" height="28" rx="6" className="art-soft" /><rect x="258" y="110" width="60" height="28" rx="6" className="art-soft" /></g>
        <g><rect x="70" y="170" width="60" height="28" rx="6" className="art-green" /><rect x="142" y="170" width="104" height="28" rx="6" className="art-soft" /><rect x="258" y="170" width="86" height="28" rx="6" className="art-soft" /></g>
        <g><rect x="74" y="230" width="56" height="28" rx="6" className="art-green" /><rect x="142" y="230" width="104" height="28" rx="6" className="art-soft" /><rect x="258" y="230" width="70" height="28" rx="6" className="art-soft" /></g>
      </>
    ),
  },
  {
    // Bars, climbing
    line: "M400 30 C320 0 40 -20 40 60 V262 Q40 270 48 270 H76 V204 Q76 196 84 196 H122 Q130 196 130 204 V270 H156 V158 Q156 150 164 150 H202 Q210 150 210 158 V270 H236 V112 Q236 104 244 104 H282 Q290 104 290 112 V270 H316 V56 Q316 48 324 48 H362 Q370 48 370 56 V270 H400",
    fill: (
      <>
        <path d="M76 270V204Q76 196 84 196H122Q130 196 130 204V270Z" className="art-mid art-grow" />
        <path d="M156 270V158Q156 150 164 150H202Q210 150 210 158V270Z" className="art-deep art-grow" />
        <path d="M236 270V112Q236 104 244 104H282Q290 104 290 112V270Z" className="art-leaf art-grow" />
        <path d="M316 270V56Q316 48 324 48H362Q370 48 370 56V270Z" className="art-green art-grow" />
      </>
    ),
  },
  {
    // A loop that never stops: a message goes in, an invoice comes out
    line: "M40 40 C150 -20 372 -10 372 150 C372 200 340 226 296 226 C216 226 184 74 104 74 C60 74 28 106 28 150 C28 194 60 226 104 226 C184 226 216 74 296 74 C340 74 372 100 372 150 C372 270 200 312 40 276",
    fill: (
      <>
        <path d="M104 74C60 74 28 106 28 150C28 194 60 226 104 226C146 226 174 184 200 150C174 116 146 74 104 74Z" className="art-deep" />
        <path d="M296 74C340 74 372 106 372 150C372 194 340 226 296 226C254 226 226 184 200 150C226 116 254 74 296 74Z" className="art-mid" />
        <path d="M82 122H128Q140 122 140 134V154Q140 166 128 166H104L88 180V166H82Q70 166 70 154V134Q70 122 82 122Z" className="art-green" />
        <g><path d="M270 112H322V190L313 182L304 190L296 182L287 190L279 182L270 190Z" className="art-pale" /><path d="M281 130H311M281 146H311M281 162H298" className="art-rule" /></g>
        <circle r="9" className="art-pale art-orbit" />
      </>
    ),
  },
  {
    // A tangle, worked out and straightened
    line: "M400 30 C330 -20 200 10 230 90 C250 150 330 130 310 70 C290 10 170 0 130 60 C90 130 200 200 260 150 C310 100 220 20 150 30 C70 44 100 150 180 130 C240 112 200 50 160 80 C120 112 190 190 250 180 C330 160 300 40 210 60 C130 80 60 100 60 180 V262 Q60 270 68 270 H104 V222 Q104 214 112 214 H144 Q152 214 152 222 V270 H196 V222 Q196 214 204 214 H236 Q244 214 244 222 V270 H288 V222 Q288 214 296 214 H328 Q336 214 336 222 V270 H400",
    fill: (
      <>
        <rect x="104" y="214" width="48" height="56" rx="8" className="art-deep" />
        <rect x="196" y="214" width="48" height="56" rx="8" className="art-leaf" />
        <rect x="288" y="214" width="48" height="56" rx="8" className="art-green" />
      </>
    ),
  },
  {
    // A phone, with notifications arriving
    line: "M40 258 C90 258 130 258 130 214 V34 Q130 8 156 8 H256 Q282 8 282 34 V266 Q282 292 256 292 H156 C120 292 90 292 40 292",
    fill: (
      <>
        <path d="M130 34Q130 8 156 8H256Q282 8 282 34V266Q282 292 256 292H156Q130 292 130 266Z" className="art-deep" />
        <rect x="184" y="22" width="44" height="9" rx="4.5" className="art-ink" />
        <g><rect x="146" y="52" width="120" height="46" rx="9" className="art-green" /><rect x="158" y="65" width="62" height="7" rx="3" className="art-ink" /><rect x="158" y="79" width="84" height="6" rx="3" className="art-ink" opacity=".5" /></g>
        <g><rect x="146" y="108" width="120" height="46" rx="9" className="art-pale" /><rect x="158" y="121" width="50" height="7" rx="3" className="art-ink" /><rect x="158" y="135" width="76" height="6" rx="3" className="art-ink" opacity=".5" /></g>
        <g className="art-leaf"><rect x="146" y="172" width="34" height="34" rx="9" /><rect x="189" y="172" width="34" height="34" rx="9" /><rect x="232" y="172" width="34" height="34" rx="9" /><rect x="146" y="216" width="34" height="34" rx="9" /><rect x="189" y="216" width="34" height="34" rx="9" /></g>
        <rect x="232" y="216" width="34" height="34" rx="9" className="art-green" />
      </>
    ),
  },
];
