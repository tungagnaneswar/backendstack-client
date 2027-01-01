/** A ring-bound quiz sheet and a little terminal, drawn in the course sketch palette. */
export function QuizArt() {
  return <svg viewBox="0 0 420 244" fill="none" stroke="#15352b" strokeWidth="2.6"
    strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <ellipse cx="212" cy="215" rx="153" ry="9" fill="#15352b" opacity=".12" stroke="none" />
    <path d="M43 214h337m-310 7h42m199 0h19M34 214h-9m366 0h4" />
    <g transform="rotate(-9 140 126)">
      <rect x="69" y="43" width="150" height="164" rx="10" fill="#15352b" />
      <rect x="64" y="37" width="150" height="165" rx="10" fill="#5eae90" />
      <rect x="68" y="34" width="140" height="163" rx="8" fill="#f7e4bd" />
      <rect x="68" y="29" width="140" height="163" rx="8" fill="#fffdf2" />
      <path d="M69 61h138" stroke="#b4cabc" strokeWidth="1.5" />
      {[84,106,128,150,172,194].map(x => <g key={x}>
        <circle cx={x} cy="44" r="4" fill="#173729" />
        <rect x={x-3} y="21" width="6" height="23" rx="3" fill="#ffc35d" strokeWidth="2" />
      </g>)}
      {[76,114,152].map((y,i) => <g key={y} transform={"translate(87 " + y + ")"}>
        <rect width="19" height="19" rx="4" fill={i === 2 ? "#fffaf0" : "#9be6bc"} />
        {i !== 2 && <path d="M5 7l6 7L26-5" strokeWidth="3.6" />}
        <path d="M35 4h60M35 14h38" strokeWidth="3.3" />
      </g>)}
      <path d="M72 172v7m5-3v9m6-4v5" strokeWidth="1.4" />
    </g>
    <path d="M321 104c-9-33 8-60 35-60 2 25-6 50-35 60Z" fill="#84cd98" />
    <path d="M323 98q8-24 22-39m-7 10 1-10m-8 23 12-5" strokeWidth="2" />
    <path d="M335 111c14-29 36-34 53-25q-10 31-53 25Z" fill="#4ba37d" />
    <path d="M340 109q15-12 34-17" />
    <g transform="translate(142 168) rotate(-44)">
      <path d="M0 0 36-15h144q11 0 11 10V5q0 10-11 10H36Z" fill="#fbd290" />
      <path d="M0 0 13-5v10Z" fill="#15352b" />
      <path d="M36-15h119v30H36l5-9-7-6 7-7Z" fill="#ffbd42" />
      <path d="M41 6h114v9H36Z" fill="#f3943b" stroke="none" />
      <path d="M41-7h108M41 6h108" strokeWidth="1.6" />
      <path d="M153-15h27q11 0 11 10V5q0 10-11 10h-27Z" fill="#ff906e" />
      <path d="M150-16h15v32h-15Z" fill="#f3f2cf" />
      <path d="M155-15v30m5-30v30m13-23h6" strokeWidth="1.5" />
    </g>
    <g transform="rotate(5 290 164)">
      <path d="M246 187v13q-16-1-16 14h37v-26m48 0v10q-14 0-14 11h33v-26" fill="#163a2e" />
      <path d="M251 97h85q13 0 17 13l5 61q1 19-13 23l-21 5h-67Z" fill="#55a386" />
      <rect x="227" y="97" width="112" height="103" rx="16" fill="#a3e7bd" />
      <rect x="237" y="108" width="92" height="66" rx="13" fill="#5daa8a" />
      <path d="M246 113q36-5 72 0 7 1 7 10v32q0 12-10 13-33 3-66 0-9-1-9-13v-31q0-9 6-11Z" fill="#123d32" />
      <path d="M264 135v8m35-8v8" stroke="#b4ffcd" strokeWidth="6.4" />
      <path d="M274 149q8 10 16 0" stroke="#b4ffcd" strokeWidth="3.6" />
      <path d="M253 148h5m47 0h5" stroke="#ffae7b" strokeWidth="3.2" />
      <path d="M248 126q0-6 6-6l12-1" stroke="#8dceb0" strokeWidth="2" />
      <path d="M242 185h40m62-61 1 19m4-19 1 19" />
      <circle cx="314" cy="186" r="5" fill="#ffc14c" />
      <path d="M246 192h21" strokeWidth="1.5" />
    </g>
    <path d="M28 85l-12-5m19-5L23 60m22 10-2-11m329 104 15-4m-16 14 9 3M303 37l5-11m3 20 12-6" />
    <path d="M40 121q2 14 14 15-13 2-14 16-1-14-14-16 13-2 14-15ZM229 19q1 11 12 13-10 2-12 13-2-11-12-13 11-2 12-13Z" fill="#ffb63d" />
    <path d="M366 121v14m-7-7h14M209 181v10m-5-5h10" />
  </svg>;
}
