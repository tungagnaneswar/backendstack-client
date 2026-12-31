import { CourseSketch } from "@/features/home/components/course-sketch";

export function StudySketch({ slug }: { slug: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 246 180" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 163h213M60 172h24m84 0h28" />
      <path d="M46 140h154l-2 22H49c-11 0-13-22-3-22Z" fill="#fffbed" />
      <path d="M201 138H49c-17 0-17 25 0 25h153v-5H51c-11 0-11-15 0-15h150Z" fill="#ffbc4d" />
      <path d="M61 149h66m-42 5h11m30 0h13M177 143l-1 16" strokeWidth="1.5" />
      <path d="m153 144-1 29 8-7 7 6v-28" fill="#ea8656" />
      <g transform="rotate(-5 127 127)">
        <path d="M56 102h144v28H60Z" fill="#fffbed" />
        <path d="M57 100h138c18 0 18 33 0 33H57v-6h135c10 0 10-21 0-21H57Z" fill="#69b99c" />
        <path d="M77 108v17m5-17v17m42-11h58m-79 7h36" strokeWidth="1.5" />
      </g>
      <path d="M64 78h115v22H65c-15 0-15-22-1-22Z" fill="#fffbed" />
      <path d="M180 75H66c-20 0-20 27 0 27h114v-5H69c-13 0-13-17 0-17h111Z" fill="#b1a9ef" />
      <path d="M80 85h43m23 6h19m-8-6h11" strokeWidth="1.5" />
      <svg x="75" y="0" width="93" height="82" overflow="visible"><CourseSketch slug={slug} /></svg>
      <path d="m49 34 3 10 9 2-9 3-3 9-3-9-8-3 8-2ZM196 39l2 7 8 3-8 2-2 7-2-7-7-2 7-3Z" fill="#ffbe54" />
      <path d="M31 93h9m-4-5v10m176-20h9m-4-4v9M176 15l6-7m-3 14 9-3" />
    </svg>
  );
}
