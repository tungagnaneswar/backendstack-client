"use client";

import Link from "next/link";
import { useState, useSyncExternalStore } from "react";
import { ArrowRight, ArrowUpRight, BookOpen, Check, ChevronRight, CircleCheck, Download, Flag, Lightbulb, Milestone, Terminal, Undo2 } from "lucide-react";
import { useLearning } from "@/shared/context/LearningContext";
import { useProgress } from "@/shared/hooks/useProgress";
import { Sheet, SheetContent, SheetDescription, SheetTitle } from "@/shared/ui/sheet";
import brand from "@/shared/components/layout/brand.module.css";
import { nextStep, phases, readChecks, steps, type RoadStep } from "./guide";
import { Trail } from "./Trail";
import { saveMap } from "./save-map";
import css from "./roadmap.module.css";

type Lessons = Record<string, string>;
const change = "roadmap-change";
function subscribe(update: () => void) {
  window.addEventListener(change, update);
  window.addEventListener("storage", update);
  window.addEventListener("hashchange", update);
  return () => {
    window.removeEventListener(change, update);
    window.removeEventListener("storage", update);
    window.removeEventListener("hashchange", update);
  };
}
function saved(key: string) {
  try { return localStorage.getItem(key); } catch { return null; }
}
const number = (step: RoadStep) => String(steps.indexOf(step) + 1).padStart(2, "0");
const find = (id: string) => steps.find(step => step.id === id);

function Guide({ step, lessons, done, toggle, select }: {
  step: RoadStep; lessons: Lessons; done: boolean; toggle: () => void; select: (id: string) => void;
}) {
  const { progress } = useProgress();
  const next = steps[steps.indexOf(step) + 1];
  const available = step.lessons.filter(key => lessons[key]);
  return (
    <div className={css.guide}>
      <div className={css.intro}>
        <span>Step {number(step)} / {steps.length} · {step.phase.name}</span>
        <h2>{step.title}</h2>
        <p>{step.goal}</p>
      </div>
      <div className={css.body}>
        {available.length > 0 && <div>
          <h3><BookOpen size={17} /> Study in order</h3>
          {available.map(key => <Link className={css.resource} href={"/courses/" + key} key={key} prefetch={false}>
            {progress.completedLessons.includes(key) && <CircleCheck size={16} aria-label="Read" />}
            {lessons[key]} <ChevronRight size={15} />
          </Link>)}
        </div>}
        <div>
          <h3><Terminal size={17} /> Your task</h3>
          <p>{step.task}</p>
          <div className={css.links}>
            {step.links.map(([label, href]) => href.startsWith("https:")
              ? <a href={href} target="_blank" rel="noreferrer" key={href}>{label} <ArrowUpRight size={15} aria-label="External guide" /></a>
              : <Link href={href} key={href} prefetch={false}>{label} <ArrowRight size={15} /></Link>)}
          </div>
        </div>
        <div>
          <h3><Lightbulb size={17} /> Interview check</h3>
          <p>{step.question}</p>
          <details><summary>What a good answer covers</summary><p>{step.answer}</p></details>
        </div>
        <div className={css.actions}>
          <button onClick={toggle} aria-pressed={done}>
            {done ? <><Undo2 size={16} /> Undo completion</> : <><Check size={18} /> Mark step done</>}
          </button>
          {next && <button onClick={() => select(next.id)}>Next step <ArrowRight size={16} /></button>}
        </div>
      </div>
    </div>
  );
}

function MapBoard({ lessons, storageKey }: { lessons: Lessons; storageKey: string }) {
  const raw = useSyncExternalStore(subscribe, () => saved(storageKey), () => null);
  const hash = useSyncExternalStore(subscribe, () => location.hash.slice(1), () => "");
  const [temporary, setTemporary] = useState<string[]>();
  const [open, setOpen] = useState(false);
  const [saveFailed, setSaveFailed] = useState(false);
  const done = temporary ?? readChecks(raw);
  const next = nextStep(done);
  const current = find(hash) ?? next ?? steps[0];

  function select(id: string, show = true) {
    history.replaceState(null, "", "#" + id);
    window.dispatchEvent(new Event(change));
    const narrow = matchMedia("(max-width: 899px)").matches;
    setOpen(show && narrow);
    const node = document.getElementById(id);
    document.getElementById("step-guide")?.scrollTo(0, 0);
    document.getElementById("mobile-guide")?.scrollTo(0, 0);
    if (!open && node) node.scrollIntoView({ block: "center" });
  }

  function toggle() {
    const id = current.id;
    const updated = done.includes(id) ? done.filter(key => key !== id) : [...done, id];
    if (!hash) history.replaceState(null, "", "#" + id);
    try {
      localStorage.setItem(storageKey, JSON.stringify(updated));
      setTemporary(undefined);
    } catch { setTemporary(updated); }
    window.dispatchEvent(new Event(change));
  }

  const guide = <Guide key={current.id} step={current} lessons={lessons}
    done={done.includes(current.id)} toggle={toggle} select={select} />;
  return (
    <div className={brand.brand}>
      <article className={css.page}>
        <header className={css.hero}>
          <div>
            <h1>Java backend <em>roadmap</em></h1>
            <p>Build a reservation API from your first Java program, add an AI assistant and rehearse the interview.</p>
            <div className={css.progress}>
              <button onClick={() => select((next ?? steps[0]).id)}>
                {next ? done.length ? "Continue" : "Start here" : "Review map"} <ArrowRight size={18} />
              </button>
              <div>
                <span role="status">{done.length} of {steps.length} steps done</span>
                <div className={css.track}><div style={{ width: done.length / steps.length * 100 + "%" }} /></div>
              </div>
              <button className={css.save} onClick={() => {
                try { saveMap(done); setSaveFailed(false); }
                catch { setSaveFailed(true); }
              }}><Download size={17} /> Save map</button>
            </div>
            {saveFailed && <p role="alert">This browser could not save the map as an image.</p>}
          </div>
          <Trail />
        </header>
        <nav className={css.jumps} aria-label="Jump to a roadmap phase">
          {phases.map((phase, i) => <button key={phase.id} aria-current={current.phase === phase ? "step" : undefined}
            onClick={() => select(phase.rows[0][0], false)}>
            <span>0{i + 1}</span>{phase.short}
          </button>)}
        </nav>
        <div className={css.grid}>
          <div className={css.board}>
            <p className={css.note}><Milestone size={18} /> Select a step. Side-by-side topics can be done in either order.</p>
            {phases.map(phase => <section key={phase.id} className={css.phase} data-phase={phase.id}>
              <h2>{phase.name}<small>{phase.level}</small></h2>
              {phase.rows.map(row => (
                <div key={row[0]} className={css.row} data-branch={row.length === 2}>
                  {row.map(id => {
                    const step = find(id)!;
                    const finished = done.includes(id);
                    return (
                      <button id={id} key={id} aria-pressed={current.id === id} className={css.node}
                        data-done={finished} onClick={() => select(id)} aria-controls="step-guide">
                        <span className={css.num}>{finished ? <Check size={19} aria-label="Completed" /> : number(step)}</span>
                        <span>{step.title}<small>{step.topics}</small></span>
                      </button>
                    );
                  })}
                </div>
              ))}
            </section>)}
            <div className={css.finish}><Flag size={19} /> {next ? "Portfolio & interview review" : "All steps checked. Revisit your weakest round."}</div>
          </div>
          <aside className={css.side} id="step-guide" aria-label="Selected step">
            {guide}
            <p className={css.caption}>{temporary ? "Storage unavailable. Checks last until you leave this page." : "Step checks stay in this browser. Lesson ticks follow your reading progress."}</p>
          </aside>
        </div>
        <p className={css.foot}>A suggested sequence by BackendStack. Use the tasks to decide what to skip. Interview formats vary by role and company.</p>
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetContent id="mobile-guide" className={brand.brand + " " + css.sheet}>
            <SheetTitle className="sr-only">{current.title}</SheetTitle>
            <SheetDescription className="sr-only">Study links, project task and interview check</SheetDescription>
            {guide}
            <p className={css.caption}>{temporary ? "Storage unavailable. Checks last until you leave this page." : "Step checks stay in this browser."}</p>
          </SheetContent>
        </Sheet>
      </article>
    </div>
  );
}

export function Roadmap({ lessons }: { lessons: Lessons }) {
  const { store } = useLearning();
  const key = "backendstack.roadmap." + (store.account ?? "guest");
  return <MapBoard key={key} lessons={lessons} storageKey={key} />;
}
