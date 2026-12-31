"use client";

import { useState } from "react";
import { Pause, Play } from "lucide-react";
import { OrbParticleCanvas } from "@/features/onboarding/components/OrbParticleCanvas";
import { modelFor } from "../study";
import css from "../courses.module.css";

export function CourseModel({ slug = "", title = "BackendStack" }: { slug?: string; title?: string }) {
  const [paused, setPaused] = useState(false);
  return (
    <div className={css.model}>
      <svg aria-hidden="true" className={css.wires} viewBox="0 0 440 282" fill="none" stroke="currentColor">
        <path d="M0 115h58l35-35h51M0 124h62l35-35h17M82 215h28l34-34h35m91-91h46l40-40h83m-1 160h-78l-33-33h-28m140 23h-73l-33-33h-14" />
        <path strokeDasharray="2 6" d="M50 42h64l25 25h62m44 136h53l49 49h56" />
        {[ [144,80], [114,89], [82,215], [316,90], [299,177], [319,167] ].map(([x,y]) => <circle key={x} cx={x} cy={y} r="3" />)}
        <path stroke="#ffd083" strokeWidth="2" d="M108 153h12m-6-6v12m214-38h10m-5-5v10M183 33h8m-4-4v8" />
      </svg>
      <div className={css.canvas}>
        <OrbParticleCanvas shape={modelFor(slug)} compact paused={paused} label={title + " in 3D. Drag to rotate."} />
      </div>
      <button type="button" className={css.pause} onClick={() => setPaused(!paused)}
        aria-label={paused ? "Play rotation" : "Pause rotation"}>
        {paused ? <Play size={15} aria-hidden /> : <Pause size={15} aria-hidden />}
      </button>
    </div>
  );
}
