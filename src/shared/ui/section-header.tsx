import { cn } from "@/shared/lib/utils";
import { GradientText } from "@/shared/ui/gradient-text";

interface SectionHeaderProps {
  badge?: string;
  title: string;
  /** Text within the title to render with brand gradient */
  gradientText?: string;
  subtitle?: string;
  align?: "left" | "center";
  className?: string;
}

/**
 * Consistent section header used across all landing page sections.
 * Supports optional gradient-highlighted text within the title.
 *
 * Usage:
 * ```
 * <SectionHeader
 *   badge="Learn & Grow"
 *   title="Master the skills for your"
 *   gradientText="future career"
 *   subtitle="Learn in-demand programming skills..."
 * />
 * ```
 */
export function SectionHeader({
  badge,
  title,
  gradientText,
  subtitle,
  align = "center",
  className,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "mb-8 lg:mb-12",
        align === "center" ? "text-center max-w-3xl mx-auto" : "text-left max-w-2xl",
        className
      )}
    >
      {badge && (
        <p className="text-[13px] font-bold text-primary uppercase tracking-widest mb-3">
          {badge}
        </p>
      )}
      <h2 className="text-2xl sm:text-3xl lg:text-[36px] font-bold text-foreground tracking-tight mb-4 leading-tight">
        {title}
        {gradientText && (
          <>
            {" "}
            <GradientText>{gradientText}</GradientText>
          </>
        )}
      </h2>
      {subtitle && (
        <p className="text-base sm:text-[16px] text-muted-foreground leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}

