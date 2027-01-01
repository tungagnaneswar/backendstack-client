import { useEffect, useRef } from "react";
import { basicSetup } from "codemirror";
import { EditorView } from "@codemirror/view";
import { java } from "@codemirror/lang-java";
import { PostgreSQL, sql } from "@codemirror/lang-sql";
import { oneDark } from "@codemirror/theme-one-dark";

type Props = {
  initial: string;
  isSql: boolean;
  onChange: (value: string) => void;
};

const editorTheme = EditorView.theme({
  "&": { height: "var(--editor-height, clamp(230px, 39svh, 580px))", backgroundColor: "#101e29" },
  ".cm-scroller": { fontFamily: "var(--font-mono)", fontSize: "14px", lineHeight: "1.75", overflow: "auto" },
  ".cm-content": { padding: "16px 0" },
  ".cm-line": { paddingLeft: "12px" },
  ".cm-gutters": { backgroundColor: "#101e29", color: "#8296a8", borderRightColor: "#283b48" },
  ".cm-activeLine, .cm-activeLineGutter": { backgroundColor: "#192d3b" },
  "&.cm-focused": { outline: "2px solid #45dcc0", outlineOffset: "-2px" },
});

// CodeMirror owns text and selection. Recreate the view only on reset or problem change.
export function CodeEditor({ initial, isSql, onChange }: Props) {
  const container = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const editor = new EditorView({
      parent: container.current!,
      doc: initial,
      extensions: [
        basicSetup, oneDark, editorTheme, EditorView.lineWrapping,
        isSql ? sql({ dialect: PostgreSQL }) : java(),
        EditorView.contentAttributes.of({ "aria-label": isSql ? "SQL query" : "Java code", spellcheck: "false" }),
        EditorView.updateListener.of(update => {
          if (update.docChanged) onChange(update.state.doc.toString());
        }),
      ],
    });
    return () => editor.destroy();
  }, [initial, isSql, onChange]);
  return <div ref={container} className="practice-editor min-h-0 flex-1" />;
}
