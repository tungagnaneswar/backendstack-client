/** Decorative rack drawn in the same three layers as the site mark. */
export function StackSketch() {
  return (
    <svg viewBox="0 0 216 132" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <g stroke="#8edbb7" strokeWidth="1.3">
        <path opacity=".55" d="M0 103h42q8 0 8-8V76q0-8 8-8h21m63-10h24q7 0 7-7V37q0-7 7-7h37M0 110h49q8 0 8-8V85q0-8 8-8h17m60 10h19q7 0 7 7v12q0 7 7 7h42" />
        <path strokeDasharray="2 5" d="M13 43q40-48 100 15t94 10" />
        <path d="M25 82h12v-9m150-24h12m-3 47h-14v-8" />
        <circle cx="37" cy="70" r="3" /><circle cx="184" cy="49" r="3" /><circle cx="182" cy="85" r="3" />
      </g>
      <g stroke="#092920" strokeWidth="2">
        {[34,17,0].map((dy, index) => (
          <g key={dy} transform={"translate(0 " + dy + ")"}>
            <path d="M66 40v15l43 21 42-21V40" fill="#5ba88d" />
            <path d="M66 40v15l43 21V60" fill="#b0e7c7" />
            <path d="M66 40l43-20 42 20-42 21Z" fill="#d3f3ce" />
            <path d="M72 49l15 7m-15-3 15 7m43-2 14-7" />
            <circle cx="100" cy="64" r="2.6" fill={index === 0 ? "#ffbe55" : "#0c6554"} strokeWidth="1.2" />
          </g>
        ))}
        <path d="M101 36l-9 4 9 4m15-8 9 4-9 4m-4-10-7 12" />
      </g>
      <path fill="#ffca65" d="M51 15q0 11 10 12-10 1-10 12-1-11-11-12 10-1 11-12m106 60q0 8 8 9-8 1-8 9-1-8-8-9 7-1 8-9M142 8l2 5 5 2-5 2-2 5-2-5-5-2 5-2Z" />
    </svg>
  );
}
