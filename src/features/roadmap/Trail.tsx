export function Trail() {
  return (
    <svg viewBox="0 0 368 158" fill="none" stroke="#153e33" strokeWidth="2.3" strokeLinejoin="round" strokeLinecap="round" aria-hidden>
      <path fill="#b6e9ca" d="M10 135 71 66l27 25 59-69 50 65 27-30 34 38 30-65 60 105Z"/>
      <path fill="#6db998" d="M157 22l50 65-20 19-26-43-18 41-45-13Zm141 8 60 105h-45l-27-41Z"/>
      <path fill="#fffbed" d="m124 60 33-38 30 39-22-9-6 13-11-14-12 13Zm151 20 23-50 22 39-14-7-7 9-9-10Z"/>
      <path d="M298 30V4l36 8-36 10" fill="#ffbf56"/>
      <path d="M55 133c14-31 46-54 85-46 37 6 47 22 83 15s61-35 103 7l22 26H18Z" fill="#94dfb9"/>
      <path d="M104 135c9-17 27-25 46-26s48 1 64-7q8-4 1-17c-2-9 33-18 71-14-41 0-61 10-55 17 27 30-44 29-76 47Z" fill="#ffda80"/>
      <path d="M128 134c23-25 118-16 94-47" strokeDasharray="5 6"/>
      <path d="M4 135h359M35 143h59m146 0h56m-139 7h46"/>
      {[45,68,259,336].map((x,i) => <g transform={"translate("+x+" 134) scale("+(i%2 ? ".8" : "1")+")"} key={x}>
        <path d="M0 0v-13M0-52l-12 24h6l-10 18h32L6-28h6Z" fill="#308a6e"/>
      </g>)}
      <path d="M27 47q29-30 62-14m-4-6 7 7-10 3M215 25q5-4 10 1 4-6 10-6" />
      <circle cx="65" cy="28" r="14" fill="#ffcc69"/>
    </svg>
  );
}
