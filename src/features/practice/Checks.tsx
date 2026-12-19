import { Download } from "lucide-react";
import { javaFile } from "./runner/java";
import type { JavaExercise } from "./exercises/java";
import type { ReviewExercise } from "./exercises/review";

export function DownloadJava({ code, exercise }: { code: string; exercise: JavaExercise }) {
  function download() {
    const source = javaFile(code, exercise.tests);
    const file = new Blob([source], { type: "text/plain;charset=utf-8" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(file);
    link.download = "Main.java";
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 1000);
  }

  return (
    <button onClick={download} disabled={!code.trim()}
      className="inline-flex items-center gap-1.5 font-semibold text-primary hover:underline disabled:opacity-50">
      <Download size={14} /> Download Main.java
    </button>
  );
}

export function ReviewChecks({ exercise }: { exercise: ReviewExercise }) {
  return (
    <fieldset>
      <legend className="font-semibold">Review your solution</legend>
      <p className="my-3 text-sm leading-6 text-muted-foreground">
        This exercise needs a configured Java project. Check your approach here, then test the snippet in your project.
      </p>
      {exercise.criteria.map(criterion => (
        <label key={criterion} className="flex cursor-pointer items-start gap-3 py-2 text-sm leading-5">
          <input type="checkbox" className="mt-0.5 size-4 shrink-0 accent-primary" /> {criterion}
        </label>
      ))}
    </fieldset>
  );
}
