import { ChevronDown, Lightbulb } from "lucide-react";
import type { ProblemDetails } from "./catalog";

export function ProblemDescription({ problem }: { problem: ProblemDetails }) {
  return (
    <div className="space-y-6">
      <section>
        <h2 className="mb-2 text-base font-semibold">Description</h2>
        <p className="text-[15px] leading-7">{problem.task}</p>
        <p className="mt-2 whitespace-pre-line break-words text-[15px] leading-7 text-muted-foreground">{problem.description}</p>
      </section>

      {problem.examples.map((example, index) => (
        <section key={example.input}>
          <h2 className="mb-2 text-base font-semibold">Example {index + 1}</h2>
          <dl className="overflow-hidden rounded-xl border text-sm">
            <div className="bg-muted/50 px-4 py-3">
              <dt className="text-xs font-semibold text-muted-foreground">Input</dt>
              <dd className="mt-1 whitespace-pre-wrap break-words font-mono leading-6">{example.input}</dd>
            </div>
            <div className="border-t bg-primary/5 px-4 py-3">
              <dt className="text-xs font-semibold text-primary">Output</dt>
              <dd className="mt-1 whitespace-pre-wrap break-words font-mono leading-6">{example.output}</dd>
            </div>
            <div className="border-t px-4 py-3">
              <dt className="mb-1 font-semibold">Explanation</dt>
              <dd className="leading-6 text-muted-foreground">{example.explanation}</dd>
            </div>
          </dl>
        </section>
      ))}

      <section>
        <h2 className="mb-2 text-base font-semibold">Constraints</h2>
        <ul className="list-disc space-y-2 pl-5 text-sm leading-6 marker:text-primary">
          {problem.constraints.map(rule => <li key={rule}>{rule}</li>)}
        </ul>
      </section>

      <section id="problem-hints" className="scroll-mt-32 lg:scroll-mt-20">
        <h2 className="mb-2 text-base font-semibold">Hints</h2>
        <div className="divide-y rounded-xl border">
          {problem.hints.map((hint, index) => (
            <details key={hint} className="group">
              <summary className="flex cursor-pointer list-none items-center gap-2 px-4 py-3 text-sm font-semibold hover:text-primary [&::-webkit-details-marker]:hidden">
                <Lightbulb size={16} className="text-primary" />
                Hint {index + 1}
                <ChevronDown size={16} className="ml-auto transition-transform group-open:rotate-180" />
              </summary>
              <p className="px-4 pb-4 text-sm leading-6">{hint}</p>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}
