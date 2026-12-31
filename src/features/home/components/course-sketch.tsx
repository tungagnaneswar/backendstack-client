import { CodeXml } from "lucide-react";

function Mug() {
  return (
    <>
      <ellipse cx="44" cy="72" rx="36" ry="5" fill="currentColor" />
      <path fill="#f7864f" d="M61 35q32-10 23 13-3 9-24 12v-7q17-3 18-10 1-6-14-2Z" />
      <path fill="#ff915c" d="M16 31q1 41 16 41h20q14-3 15-41Z" />
      <ellipse cx="41.5" cy="31" rx="25.5" ry="7" fill="#fff4db" />
      <path fill="currentColor" d="M21 35q17-9 41 0-20 7-41 0Z" />
      <path d="M33 21C21 12 43 10 35 3m10 17c-9-7 11-10 5-17M23 43q1 15 6 19" />
      <path d="M51 68l6-8m-1 7 4-6M8 24l-5-3m8-2-3-6m65 10 6-5" />
    </>
  );
}

function Books() {
  return (
    <g transform="rotate(-7 48 43)">
      <ellipse cx="48" cy="73" rx="38" ry="4" fill="currentColor" />
      <path d="M77 45l-46 4q-12 1-6 16l3 3 48-5" fill="#fff4db" />
      <path d="M80 48l-46 5q-11 1-6 12l4 2 46-4v5l-50 4-16-9q-7-14 3-17l45-6Z" fill="#6db9a1" />
      <path d="M13 30v14l47 9 5-16Z" fill="#fff4db" />
      <path d="M10 29l23-14 46 9q10 3 4 18L61 55 10 45v-5l47 9q7-3 3-11l-50-9Z" fill="#f8bb44" />
      <path d="M61 37l20-11M17 36l17 4m9 18 28-3m-8 5 7-1m-6-16 5-6m-4 10 7-8M39 7l1-5m10 8 4-6M26 9l-4-5" />
    </g>
  );
}

function Chip() {
  return (
    <g transform="rotate(10 48 42)">
      <path d="M30 9v67m12-67v67M54 9v67M66 9v67M13 24h70M13 36h70M13 48h70M13 60h70" strokeWidth="5" />
      <rect x="21" y="15" width="54" height="54" rx="6" fill="currentColor" />
      <rect x="21" y="12" width="54" height="53" rx="6" fill="#a89de4" />
      <rect x="31" y="22" width="34" height="33" rx="3" fill="#fff4db" />
      <path d="M44 32l-6 6 6 6m8-12 6 6-6 6m-26 15h1M68 61l4-4M6 17l-4-4m86 51 5 3" />
    </g>
  );
}

const sketches: Record<string, React.ReactNode> = {
  java: <Mug />,
  databases: <Books />,
  "spring-boot": <Chip />,
};

export function CourseSketch({ slug }: { slug: string }) {
  return (
    <svg viewBox="0 0 96 84" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      {sketches[slug] ?? <CodeXml x={20} y={14} size={56} />}
    </svg>
  );
}
