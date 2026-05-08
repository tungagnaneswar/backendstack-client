import * as React from "react"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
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
  /** Main heading — supports JSX for gradient text */
  title: React.ReactNode
  /** Subtitle paragraph */
  subtitle?: string
  /** Extra content below subtitle (CTAs, stats, etc.) */
  actions?: React.ReactNode
  /** Additional className for the outer section */
  className?: string
  /** Maximum width constraint for the text content */
  maxWidth?: string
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
}: PageHeaderProps) {
  return (
    <section
      className={cn(
        "relative pt-24 pb-6 sm:pt-32 lg:pt-40 lg:pb-8 overflow-hidden",
        className
      )}
    >
      {/* Background elements */}
      <div className="absolute inset-0 bg-gradient-to-b from-indigo-50/50 via-white to-white" />
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-indigo-100/30 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-violet-100/20 rounded-full blur-3xl translate-y-1/2 -translate-x-1/4" />

      <div className="container-page relative">
        <div className={maxWidth}>
          {/* Back link */}
          {backLink && (
            <Link
              href={backLink.href}
              className="inline-flex items-center text-[12px] sm:text-[13px] font-bold text-indigo-500 uppercase tracking-wider mb-6 sm:mb-8 hover:text-indigo-600 transition-colors group"
            >
              <ArrowLeft className="mr-2 h-4 w-4 group-hover:-translate-x-1 transition-transform" />
              {backLink.label}
            </Link>
          )}

          {/* Badge */}
          {badge && (
            <div className="flex items-center gap-3 mb-6">
              {badge.icon && (
                <div className="flex items-center justify-center w-12 h-12 rounded-2xl bg-white shadow-xl shadow-indigo-500/10 border border-indigo-50 text-indigo-600">
                  <badge.icon className="w-6 h-6" />
                </div>
              )}
              <Badge className="bg-indigo-50 text-indigo-700 border-indigo-100 text-[12px] font-bold uppercase tracking-wider px-4 py-1.5 rounded-xl">
                {badge.text}
              </Badge>
            </div>
          )}

          {/* Title */}
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight leading-[1.1] mb-4 sm:mb-6">
            {title}
          </h1>

          {/* Subtitle */}
          {subtitle && (
            <p className="text-[15px] sm:text-lg lg:text-xl text-slate-500 leading-relaxed font-medium mb-4">
              {subtitle}
            </p>
          )}

          {/* Actions */}
          {actions && <div className="mt-2">{actions}</div>}
        </div>
      </div>
    </section>
  )
}
