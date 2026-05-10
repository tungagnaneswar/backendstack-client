"use client";

import { useState } from "react";
import { CheckCircle, XCircle, HelpCircle } from "lucide-react";

interface QuizOption {
  label: string;
  correct?: boolean;
}

interface QuizProps {
  question: string;
  options: QuizOption[];
  explanation?: string;
}

/**
 * Interactive multiple-choice quiz embeddable in MDX.
 * Usage in MDX:
 * <Quiz
 *   question="What does JVM stand for?"
 *   options={[
 *     { label: "Java Virtual Machine", correct: true },
 *     { label: "Java Version Manager" },
 *     { label: "Java Visual Monitor" },
 *   ]}
 *   explanation="JVM is the engine that runs Java bytecode."
 * />
 */
export function Quiz({ question, options, explanation }: QuizProps) {
  const [selected, setSelected] = useState<number | null>(null);
  const [revealed, setRevealed] = useState(false);

  const handleSelect = (index: number) => {
    if (revealed) return;
    setSelected(index);
    setRevealed(true);
  };

  const isCorrect = selected !== null && options[selected]?.correct === true;

  return (
    <div className="my-8 rounded-2xl border border-neutral-200/80 bg-neutral-50/50 p-6">
      <div className="flex items-center gap-2 mb-4">
        <HelpCircle className="w-5 h-5 text-violet-500" />
        <span className="text-[11px] font-bold uppercase tracking-wider text-violet-600">
          Quick Check
        </span>
      </div>

      <p className="text-[16px] font-semibold text-neutral-900 mb-5">
        {question}
      </p>

      <div className="space-y-2.5">
        {options.map((option, i) => {
          const isSelected = selected === i;
          const isOptionCorrect = option.correct === true;

          let borderClass = "border-neutral-200 hover:border-violet-300 hover:bg-violet-50/30";
          let iconElement = null;

          if (revealed) {
            if (isOptionCorrect) {
              borderClass = "border-emerald-300 bg-emerald-50";
              iconElement = <CheckCircle className="w-4.5 h-4.5 text-emerald-500 shrink-0" />;
            } else if (isSelected && !isOptionCorrect) {
              borderClass = "border-red-300 bg-red-50";
              iconElement = <XCircle className="w-4.5 h-4.5 text-red-500 shrink-0" />;
            } else {
              borderClass = "border-neutral-200 opacity-60";
            }
          }

          return (
            <button
              key={i}
              onClick={() => handleSelect(i)}
              disabled={revealed}
              className={`w-full text-left flex items-center gap-3 px-4 py-3 rounded-xl border text-[14.5px] transition-all duration-200 ${borderClass} ${
                revealed ? "cursor-default" : "cursor-pointer"
              }`}
            >
              <span
                className={`w-7 h-7 rounded-full flex items-center justify-center text-[12px] font-bold shrink-0 ${
                  isSelected && revealed
                    ? isCorrect
                      ? "bg-emerald-500 text-white"
                      : "bg-red-500 text-white"
                    : "bg-neutral-200 text-neutral-500"
                }`}
              >
                {String.fromCharCode(65 + i)}
              </span>
              <span className="flex-1 text-neutral-700">{option.label}</span>
              {iconElement}
            </button>
          );
        })}
      </div>

      {revealed && (
        <div
          className={`mt-5 p-4 rounded-xl text-[14px] leading-relaxed ${
            isCorrect
              ? "bg-emerald-50 border border-emerald-200 text-emerald-800"
              : "bg-amber-50 border border-amber-200 text-amber-800"
          }`}
        >
          <p className="font-semibold mb-1">
            {isCorrect ? "✅ Correct!" : "❌ Not quite."}
          </p>
          {explanation && <p>{explanation}</p>}
        </div>
      )}
    </div>
  );
}
