import * as React from "react"

interface GradientTextProps {
  children: React.ReactNode
  className?: string
  from?: string
  to?: string
}

/**
 * Reusable gradient text component. Eliminates the repeated
 * `bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent`
 * pattern scattered across every section.
 */
export function GradientText({
  children,
  className = "",
  from = "from-indigo-600",
  to = "to-violet-600",
}: GradientTextProps) {
  return (
    <span
      className={`bg-gradient-to-r ${from} ${to} bg-clip-text text-transparent ${className}`}
    >
      {children}
    </span>
  )
}
