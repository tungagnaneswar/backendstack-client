import type { MDXComponents } from "mdx/types";
import { CodeBlock } from "./code-block";
import { Callout } from "./callout";
import { Quiz } from "./quiz";
import { ComparisonTable } from "./comparison-table";
import { Diagram } from "./diagram";

/**
 * MDX component registry.
 * Maps HTML elements to styled React components, and
 * registers custom components available in MDX files.
 */
export const mdxComponents: MDXComponents = {
  // ─── HTML element overrides ───

  h2: ({ children, id, ...props }) => (
    <h2
      id={id}
      className="text-[26px] font-bold text-neutral-900 tracking-tight mt-16 mb-6 scroll-mt-32 first:mt-0"
      {...props}
    >
      {children}
    </h2>
  ),

  h3: ({ children, id, ...props }) => (
    <h3
      id={id}
      className="text-[19px] font-bold text-neutral-900 mt-10 mb-4 tracking-tight scroll-mt-32"
      {...props}
    >
      {children}
    </h3>
  ),

  h4: ({ children, ...props }) => (
    <h4
      className="text-[16px] font-semibold text-neutral-800 mt-8 mb-3"
      {...props}
    >
      {children}
    </h4>
  ),

  p: ({ children, ...props }) => (
    <p
      className="text-[15.5px] text-neutral-700 leading-[1.85] mb-4"
      {...props}
    >
      {children}
    </p>
  ),

  ul: ({ children, ...props }) => (
    <ul className="my-4 space-y-2.5" {...props}>
      {children}
    </ul>
  ),

  ol: ({ children, ...props }) => (
    <ol className="my-4 space-y-2.5 list-none counter-reset-list" {...props}>
      {children}
    </ol>
  ),

  li: ({ children, ...props }) => (
    <li
      className="flex items-start gap-3 text-[15px] text-neutral-700 leading-relaxed"
      {...props}
    >
      <span className="mt-2 w-1.5 h-1.5 rounded-full bg-neutral-400 shrink-0" />
      <span>{children}</span>
    </li>
  ),

  blockquote: ({ children, ...props }) => (
    <blockquote
      className="my-6 border-l-[3px] border-neutral-900 bg-neutral-50 pl-5 pr-4 py-4 rounded-r-lg text-[15px] text-neutral-700 leading-relaxed italic"
      {...props}
    >
      {children}
    </blockquote>
  ),

  pre: ({ children, ...props }) => {
    // rehype-pretty-code wraps code in a <pre> with data attributes
    // Pass through to let the syntax highlighter work
    return (
      <CodeBlock {...props}>{children}</CodeBlock>
    );
  },

  code: ({ children, className, ...props }) => {
    // Inline code (not inside a pre block)
    if (!className) {
      return (
        <code
          className="px-1.5 py-0.5 bg-neutral-100 text-neutral-800 rounded-md text-[13.5px] font-mono border border-neutral-200/60"
          {...props}
        >
          {children}
        </code>
      );
    }
    // Code inside pre block — let pre handle it
    return (
      <code className={className} {...props}>
        {children}
      </code>
    );
  },

  a: ({ children, href, ...props }) => (
    <a
      href={href}
      target={href?.startsWith("http") ? "_blank" : undefined}
      rel={href?.startsWith("http") ? "noopener noreferrer" : undefined}
      className="text-violet-600 hover:text-violet-800 underline underline-offset-2 decoration-violet-300 hover:decoration-violet-500 transition-colors"
      {...props}
    >
      {children}
    </a>
  ),

  strong: ({ children, ...props }) => (
    <strong className="font-semibold text-neutral-900" {...props}>
      {children}
    </strong>
  ),

  em: ({ children, ...props }) => (
    <em className="italic text-neutral-600" {...props}>
      {children}
    </em>
  ),

  table: ({ children, ...props }) => (
    <div className="my-6 overflow-x-auto rounded-xl border border-neutral-200/80">
      <table className="w-full text-[14px]" {...props}>
        {children}
      </table>
    </div>
  ),

  th: ({ children, ...props }) => (
    <th
      className="px-4 py-3 text-left font-semibold text-neutral-700 border-b border-neutral-200/80 bg-neutral-50"
      {...props}
    >
      {children}
    </th>
  ),

  td: ({ children, ...props }) => (
    <td className="px-4 py-3 text-neutral-600" {...props}>
      {children}
    </td>
  ),

  tr: ({ children, ...props }) => (
    <tr
      className="border-b border-neutral-100 last:border-0 hover:bg-neutral-50/50 transition-colors"
      {...props}
    >
      {children}
    </tr>
  ),

  hr: () => <hr className="my-12 border-neutral-100" />,

  // ─── Custom MDX components ───

  Callout,
  Quiz,
  ComparisonTable,
  Diagram,
  CodeBlock,
};
