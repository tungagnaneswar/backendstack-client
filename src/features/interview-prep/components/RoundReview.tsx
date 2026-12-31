import { useState } from "react";
import { voiceInterviewService, type VoiceEvaluationResult } from "../services/voiceInterviewService";
import css from "./studio.module.css";

const ratings = [
  ["helpful", "Helpful"], ["too_easy", "Too easy"], ["too_hard", "Too hard"],
  ["incorrect", "Scoring issue"], ["audio", "Audio issue"],
];

export function RoundReview({ result, sessionId, next }: {
  result: VoiceEvaluationResult;
  sessionId: string;
  next: () => void;
}) {
  const [rating, setRating] = useState<"idle" | "saving" | "saved" | "error">("idle");
  async function rate(value: string) {
    setRating("saving");
    try {
      await voiceInterviewService.rate(sessionId, value);
      setRating("saved");
    } catch {
      setRating("error");
    }
  }

  return <section className={css.review} aria-label="Review this round">
    {!!Object.keys(result.evidence ?? {}).length && <details>
      <summary>Evidence from your answers</summary>
      {Object.entries(result.evidence ?? {}).map(([skill, quote]) =>
        <blockquote key={skill}><strong>{skill}</strong> “{quote}”</blockquote>)}
    </details>}
    {!!result.references?.length && <div>
      <strong>Read the source</strong>
      {result.references.filter(source => source.url.startsWith("https://")).map(source =>
        <a key={source.url} href={source.url} target="_blank" rel="noopener noreferrer">{source.title} ↗</a>)}
    </div>}
    {result.saved && result.references?.length ? <div>
      <p role="status">{rating === "saved" ? "Thanks for reviewing this round."
        : rating === "error" ? "Couldn’t save your rating. Try again." : "How did this round feel?"}</p>
      {rating !== "saved" && ratings.map(([key, label]) => <button type="button" key={key}
        disabled={rating === "saving"} onClick={() => void rate(key)}>{label}</button>)}
    </div> : null}
    <button type="button" className={css.next} onClick={next}>Choose next round →</button>
  </section>;
}
