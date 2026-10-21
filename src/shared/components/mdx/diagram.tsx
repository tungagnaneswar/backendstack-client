interface DiagramProps {
  children: string;
  title?: string;
  type?: "mermaid" | "ascii";
}

/**
 * Diagram wrapper for MDX content.
 * Currently renders as a styled preformatted block.
 * Can be extended to support Mermaid rendering client-side.
 *
 * Usage in MDX:
 * <Diagram title="JVM Architecture">
 * JDK = JRE + Development Tools
 * JRE = JVM + Standard Libraries
 * JVM = The engine that runs bytecode
 * </Diagram>
 */
export function Diagram({ children, title, type = "ascii" }: DiagramProps) {
  return (
    <div className="my-6 rounded-xl border border-border bg-muted/20 overflow-hidden">
      {title && (
        <div className="px-4 py-2.5 border-b border-border bg-muted/40">
          <span className="text-[12px] font-bold text-primary uppercase tracking-wider">
            {type === "mermaid" ? "📊 Diagram" : "📐 Diagram"} — {title}
          </span>
        </div>
      )}
      <pre className="p-5 text-[13.5px] font-mono text-neutral-700 dark:text-neutral-200 leading-relaxed overflow-x-auto whitespace-pre">
        {children}
      </pre>
    </div>
  );
}
