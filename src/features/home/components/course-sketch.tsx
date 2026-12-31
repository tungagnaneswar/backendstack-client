import {
  ArrowLeftRight, Atom, Boxes, Braces, Cable, Cloud, CodeXml, Database, FileCheck2,
  GitBranch, Layers, Leaf, Network, RadioTower, Search, ShieldCheck, Timer, Workflow, Zap,
} from "lucide-react";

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

const symbols = {
  concurrency: ArrowLeftRight, dsa: GitBranch, jdbc: Cable, hibernate: Database,
  "spring-core": Leaf, "spring-security": ShieldCheck, rest: Braces, testing: FileCheck2,
  microservices: Boxes, kafka: RadioTower, redis: Zap, lld: Workflow, "system-design": Network,
  devops: Cloud, production: Search, react: Atom, jvm: Timer, "advanced-java": Layers,
};

const sketches: Record<string, React.ReactNode> = {
  java: <Mug />,
  "advanced-java": <Books />,
  jvm: <Chip />,
  databases: (
    <g transform="rotate(-7 48 42)">
      <ellipse cx="48" cy="72" rx="34" ry="5" fill="currentColor" />
      {[50, 33, 16].map((y, index) => <g key={y} transform={"translate(0 " + y + ")"}>
        <path d="M21 1v15c0 15 54 15 54 0V1Z" fill={["#519f8d","#72c6a9","#a2e4c3"][index]} />
        <ellipse cx="48" cy="1" rx="27" ry="10" fill="#fff8da" />
        <path d="M30 12v5m6-3v5" />
        <circle cx="64" cy="15" r="3" fill="#ffbe44" />
      </g>)}
      <path d="M6 36h8m-4-4v8M84 12v10m-5-5h10" />
    </g>
  ),
  "spring-boot": (
    <g transform="rotate(8 48 42)">
      <path d="M16 24 47 6l31 18v37L47 79 16 61Z" fill="#4f9870" />
      <path d="M16 20 47 3l31 17v36L47 74 16 56Z" fill="#afe687" />
      <path d="M54 22a18 18 0 1 1-14 0M47 16v21" strokeWidth="6" />
      <path d="M4 31h6m-3-3v6M85 42v10m-5-5h10" />
    </g>
  ),
};

export function CourseSketch({ slug }: { slug: string }) {
  const Icon = Object.hasOwn(symbols, slug) ? symbols[slug as keyof typeof symbols] : CodeXml;
  return (
    <svg viewBox="0 0 96 84" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      {Object.hasOwn(sketches, slug) ? sketches[slug] : (
        <g transform="rotate(-6 48 42)">
          <rect x="14" y="16" width="68" height="54" rx="8" fill="currentColor" />
          <rect x="12" y="11" width="68" height="54" rx="8" fill="#fff7d9" />
          <path d="M13 22h66M22 17h1m5 0h1m5 0h1M7 70v6m-3-3h6M84 6v10m-5-5h10" />
          <Icon x={30} y={27} size={33} strokeWidth={1.9} />
          <path d="M74 48q1 12 12 13-11 1-12 13-1-12-12-13 11-1 12-13Z" fill="#ffbc4c" />
        </g>
      )}
    </svg>
  );
}
