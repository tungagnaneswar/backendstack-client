// A small ink drawing for each stage of growth.
export function PlanPlant({ stage }: { stage: number }) {
  return (
    <svg viewBox="0 0 112 110" width="100" height="98" fill="none" stroke="#102e25"
      strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
      <ellipse cx="56" cy="99" rx="39" ry="4" fill="currentColor" opacity=".13" stroke="none" />
      <g>
        {stage === 0 ? <>
          <path d="M56 76Q57 45 70 37M57 61Q52 51 41 48" />
          <path d="M59 53Q53 26 87 23Q88 51 59 53Z" fill="#75be85" />
          <path d="M54 58Q28 64 22 38Q48 34 54 58Z" fill="#a5d378" />
          <path d="m59 53 16-18M54 58 33 46" />
        </> : <>
          <path d="M56 76Q48 49 60 22M54 67 28 45M55 68 85 49M55 43 36 27" stroke={stage===1 ? "#fce7ad" : "#153b2d"} strokeWidth="3"/>
          <path d="M50 58Q24 66 15 37Q43 32 50 58Z" fill="#64b67c"/>
          <path d="M57 62Q66 31 98 39Q92 67 57 62Z" fill="#b8dc74"/>
          <path d="M54 41Q32 41 27 15Q51 15 54 41Z" fill="#9fdc89"/>
          <path d="M55 38Q48 10 79 7Q82 32 55 38Z" fill="#64bd8c"/>
          <path d="m50 58-24-14m31 18 29-17M54 41 36 24m19 14 14-20" />
          {stage === 2 && <>
            <path d="M65 42Q74 21 97 26Q93 47 65 42Z" fill="#56ad7a"/>
            {[[28,35],[76,26],[61,49],[90,53]].map(([x,y]) =>
              <g key={x} transform={`translate(${x} ${y})`}>
                <circle r="10" fill="#ffae48"/><path d="m-2-13 2 5 4-4"/><path d="M-6-1q0-3 3-4" stroke="#fff3b9"/>
              </g>)}
          </>}
        </>}
      </g>
      <path d="M34 73H78L72 96Q56 102 40 96Z" fill={stage===1 ? "#ffca65" : "#f99970"}/>
      <path d="M35 75H78L76 81H36Z" fill="#102e25" opacity=".22" stroke="none"/>
      <rect x="30" y="67" width="52" height="10" rx="4" fill={stage===1 ? "#ffe09b" : "#ffbd93"}/>
      <path d="M43 83 45 92M48 83l1 5" stroke="#fff0cb"/>
      <path stroke="currentColor" d="M8 99h18m58 0h20M14 94h4m74-2h6"/>
    </svg>
  );
}
