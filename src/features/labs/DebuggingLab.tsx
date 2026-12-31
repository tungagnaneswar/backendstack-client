"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, Play } from "lucide-react";
import { usePracticeHistory } from "@/shared/hooks/usePracticeHistory";
import { incidents } from "./incidents";
import css from "./labs.module.css";

export function DebuggingLab() {
  const heading = useRef<HTMLHeadingElement>(null);
  const [index, setIndex] = useState(0);
  const [choice, setChoice] = useState<number>();
  const [replayed, setReplayed] = useState(false);
  const { history, record, checking } = usePracticeHistory("incidents");
  const solved = incidents.filter(item => history[item.id] === "passed").length;
  const incident = incidents[index];
  const passed = choice === incident.correct;
  const outcome = choice === undefined ? undefined : incident.options[choice];
  const next = incidents.findIndex((item, i) => i !== index && history[item.id] !== "passed");

  function select(i: number) {
    setIndex(i);
    setChoice(undefined);
    setReplayed(false);
  }

  return (
    <>
      <div className={css.progress}>
        <span>{solved} of {incidents.length} solved on this browser</span>
        <progress max={incidents.length} value={solved} aria-label="Incidents solved" />
      </div>
      <div className={css.tabs} role="group" aria-label="Choose an incident">
        {incidents.map(({ id, label }, i) => (
          <button type="button" aria-pressed={index === i} key={id} onClick={() => select(i)}>
            {history[id] === "passed" ? <Check size={17} aria-label="Solved" /> : "0" + (i + 1)} {label}
          </button>
        ))}
      </div>
      <div className={css.grid} key={incident.id}>
        <section>
          <h2 tabIndex={-1} ref={heading} className="scroll-mt-24">{incident.title}</h2>
          <p>{incident.question}</p>
          <div className={css.trace}>
            <strong>Incident log · Simulation</strong>
            <pre>{incident.trace.join("\n")}</pre>
          </div>
        </section>
        <section>
          <form onSubmit={e => {
            e.preventDefault();
            if (choice === undefined || checking) return;
            setReplayed(true);
            if (passed) record(incident.id, "passed");
          }}>
            <fieldset>
              <legend>{incident.goal}</legend>
              {incident.options.map(([label], i) => (
                <label key={label} className={css.option}>
                  <input type="radio" name="fix" value={i} checked={choice === i}
                    onChange={() => { setChoice(i); setReplayed(false); }} />
                  {label}
                </label>
              ))}
            </fieldset>
            <button type="submit" disabled={checking || choice === undefined || replayed} className={css.action}>
              <Play size={16} aria-hidden /> Replay incident
            </button>
          </form>
          <div role="status">
            {replayed && outcome && <div className={css.result} data-pass={passed}>
              <strong>{passed ? "Fixed" : "Try another fix"} · {incident.before} → {outcome[1]}</strong>
              <p>{outcome[2]}</p>
              {passed && <p><b>Explain it aloud.</b> {incident.followUp}</p>}
              <Link href={incident.resource}>{incident.reading}</Link>
            </div>}
          </div>
          {replayed && passed && (next >= 0 ?
            <button className={css.next} onClick={() => {
              select(next);
              requestAnimationFrame(() => {
                heading.current?.focus();
                heading.current?.scrollIntoView({ block: "start" });
              });
            }}>Next unsolved incident <ArrowRight size={17} aria-hidden /></button> :
            <Link className={css.next} href="/project">Try the reservation project <ArrowRight size={17} aria-hidden /></Link>
          )}
        </section>
      </div>
    </>
  );
}
