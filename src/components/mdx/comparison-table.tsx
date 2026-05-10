interface ComparisonTableProps {
  headers: string[];
  rows: string[][];
  caption?: string;
}

/**
 * Responsive comparison table for MDX content.
 * Usage in MDX:
 * <ComparisonTable
 *   headers={["Feature", "Java", "Python"]}
 *   rows={[
 *     ["Speed", "Fast", "Slower"],
 *     ["Typing", "Static", "Dynamic"],
 *   ]}
 * />
 */
export function ComparisonTable({ headers, rows, caption }: ComparisonTableProps) {
  return (
    <div className="my-6 overflow-x-auto rounded-xl border border-neutral-200/80">
      <table className="w-full text-[14px]">
        {caption && (
          <caption className="px-4 py-2 text-[12px] text-neutral-500 text-left bg-neutral-50 border-b border-neutral-200/80">
            {caption}
          </caption>
        )}
        <thead>
          <tr className="bg-neutral-50">
            {headers.map((header, i) => (
              <th
                key={i}
                className="px-4 py-3 text-left font-semibold text-neutral-700 border-b border-neutral-200/80"
              >
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, ri) => (
            <tr
              key={ri}
              className="border-b border-neutral-100 last:border-0 hover:bg-neutral-50/50 transition-colors"
            >
              {row.map((cell, ci) => (
                <td key={ci} className="px-4 py-3 text-neutral-600">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
