"use client";

import { useState } from "react";
import { Clipboard, Check } from "lucide-react";

interface CodeBlockProps {
  children: React.ReactNode;
  className?: string;
  title?: string;
}

/**
 * Enhanced code block with copy button and optional title.
 * Used both standalone and as the MDX `pre` override.
 */
export function CodeBlock({ children, className, title }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  // Extract language from className (e.g., "language-java")
  const lang = className?.replace("language-", "") || "";

  const handleCopy = () => {
    const code =
      typeof children === "string"
        ? children
        : extractTextFromChildren(children);
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="my-6 group relative">
      {(lang || title) && (
        <div className="flex items-center justify-between px-4 py-2.5 bg-neutral-800 border border-neutral-700/50 rounded-t-xl">
          <span className="text-[11px] font-semibold text-neutral-400 uppercase tracking-wider">
            {title || lang}
          </span>
          <CopyBtn copied={copied} onCopy={handleCopy} />
        </div>
      )}
      <pre
        className={`bg-neutral-900 text-neutral-100 p-5 overflow-x-auto text-[13.5px] leading-relaxed font-mono ${
          lang || title
            ? "rounded-b-xl border border-t-0 border-neutral-700/50"
            : "rounded-xl border border-neutral-700/50"
        }`}
      >
        {children}
      </pre>
    </div>
  );
}

function CopyBtn({ copied, onCopy }: { copied: boolean; onCopy: () => void }) {
  return (
    <button
      onClick={onCopy}
      className="flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-medium text-neutral-400 hover:text-white hover:bg-neutral-700 transition-all duration-200"
    >
      {copied ? (
        <>
          <Check className="w-3 h-3" /> Copied
        </>
      ) : (
        <>
          <Clipboard className="w-3 h-3" /> Copy
        </>
      )}
    </button>
  );
}

/** Recursively extract text content from React children */
function extractTextFromChildren(children: React.ReactNode): string {
  if (typeof children === "string") return children;
  if (typeof children === "number") return String(children);
  if (!children) return "";
  if (Array.isArray(children))
    return children.map(extractTextFromChildren).join("");
  if (typeof children === "object" && "props" in children) {
    const el = children as React.ReactElement<{ children?: React.ReactNode }>;
    return extractTextFromChildren(el.props.children);
  }
  return "";
}
