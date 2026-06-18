import * as React from "react"
import { cn } from "@/shared/lib/utils"
import type { LucideIcon } from "lucide-react"

interface EmptyStateProps {
  icon: LucideIcon
  title: string
  description: string
  action?: React.ReactNode
  className?: string
}

/**
 * Reusable empty/coming-soon state component.
 * Used when a list has no items or content is not yet available.
 */
export function EmptyState({
  icon: Icon,
  title,
  description,
  action,
  className,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        "text-center py-20 bg-secondary/20 rounded-[2rem] border-2 border-dashed border-border",
        className
      )}
    >
      <div className="w-16 h-16 bg-card rounded-2xl flex items-center justify-center mx-auto mb-5 shadow-sm">
        <Icon className="w-8 h-8 text-primary/40" />
      </div>
      <h3 className="text-xl font-bold text-foreground mb-2 tracking-tight">
        {title}
      </h3>
      <p className="text-[15px] text-muted-foreground max-w-xs mx-auto leading-relaxed">
        {description}
      </p>
      {action && <div className="mt-6">{action}</div>}
    </div>
  )
}
