import * as React from "react"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { Badge } from "@/shared/ui/badge"
import { cn } from "@/shared/lib/utils"
import type { LucideIcon } from "lucide-react"

interface PageHeaderProps {
  /** Optional back navigation link */
  backLink?: {
    href: string
    label: string
  }
  /** Badge displayed above the title */
  badge?: {
    icon?: LucideIcon
    text: string
  }
  /** Main heading â€” supports JSX for gradient text */
  title: React.ReactNode
  /** Subtitle paragraph */
  subtitle?: string
  /** Extra content below subtitle (CTAs, stats, etc.) */
  actions?: React.ReactNode
  /** Additional className for the outer section */
  className?: string
  /** Maximum width constraint for the text content */
  maxWidth?: string
  /** Content to display on the right side of the header */
  rightContent?: React.ReactNode
}

/**
 * Consistent page-level hero header. Used on listing pages, detail pages,
 * and any page that needs a branded top section with gradient background.
 *
 * Replaces the 4+ different hero patterns currently in use.
 */
export function PageHeader({
  backLink,
  badge,
  title,
  subtitle,
  actions,
  className,
  maxWidth = "max-w-3xl",
  rightContent,
}: PageHeaderProps) {
  return (
    <section
      className={cn(
        "relative pt-14 pb-4 sm:pt-18 lg:pt-22 lg:pb-6 overflow-hidden",
        className
      )}
    >
      {/* Background elements */}
      <div className="absolute inset-0 bg-gradient-to-b from-indigo-50/50 via-white to-white" />
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-indigo-100/25 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4" />
      <div className="absolute bottom-0 left-0 w-[350px] h-[350px] bg-violet-100/15 rounded-full blur-3xl translate-y-1/2 -translate-x-1/4" />

      <div className="container-page relative">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 lg:gap-12">
          <div className={maxWidth}>
            {/* Back link */}
          {backLink && (
            <Link
              href={backLink.href}
              className="inline-flex items-center text-[12px] sm:text-[13px] font-bold text-indigo-500 uppercase tracking-wider mb-4 sm:mb-5 hover:text-indigo-600 transition-colors group"
            >
              <ArrowLeft className="mr-2 h-4 w-4 group-hover:-translate-x-1 transition-transform" />
              {backLink.label}
            </Link>
          )}

          {/* Badge */}
          {badge && (
            <div className="flex items-center gap-3 mb-4">
              {badge.icon && (
                <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-white shadow-lg shadow-indigo-500/10 border border-indigo-50 text-indigo-600">
                  <badge.icon className="w-5 h-5" />
                </div>
              )}
              <Badge className="bg-indigo-50 text-indigo-700 border-indigo-100 text-[12px] font-bold uppercase tracking-wider px-3 py-1 rounded-lg">
                {badge.text}
              </Badge>
            </div>
          )}

          {/* Title */}
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight leading-[1.1] mb-3 sm:mb-4">
            {title}
          </h1>

          {/* Subtitle */}
          {subtitle && (
            <p className="text-[15px] sm:text-base lg:text-lg text-slate-500 leading-relaxed font-medium mb-3">
              {subtitle}
            </p>
          )}

          {/* Actions */}
          {actions && <div className="mt-1">{actions}</div>}
        </div>
        
        {/* Right Content */}
        {rightContent && (
          <div className="w-full md:w-1/2 lg:w-[500px] xl:w-[600px] shrink-0">
            {rightContent}
          </div>
        )}
        </div>
      </div>
    </section>
  )
}

