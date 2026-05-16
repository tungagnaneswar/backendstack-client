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
    <div className="my-6 rounded-xl border border-indigo-100 bg-gradient-to-br from-indigo-50/50 to-white overflow-hidden">
      {title && (
        <div className="px-4 py-2.5 border-b border-indigo-100 bg-indigo-50/50">
          <span className="text-[12px] font-bold text-indigo-600 uppercase tracking-wider">
            {type === "mermaid" ? "📊 Diagram" : "📐 Diagram"} — {title}
          </span>
        </div>
      )}
      <pre className="p-5 text-[13.5px] font-mono text-neutral-700 leading-relaxed overflow-x-auto whitespace-pre">
        {children}
      </pre>
    </div>
  );
}
