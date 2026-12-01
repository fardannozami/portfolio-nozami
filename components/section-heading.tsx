import { cn } from "@/lib/utils"
import type React from "react"

interface SectionHeadingProps {
  index: string
  eyebrow: string
  title: string
  description?: string
  className?: string
  children?: React.ReactNode
}

export function SectionHeading({ index, eyebrow, title, description, className, children }: SectionHeadingProps) {
  return (
    <div className={cn("mb-12 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between", className)}>
      <div className="max-w-2xl">
        <p className="mb-3 flex items-center gap-3 font-mono text-sm text-primary">
          <span>{index}</span>
          <span className="h-px w-8 bg-primary/50" />
          <span>{eyebrow}</span>
        </p>
        <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-foreground">{title}</h2>
        {description && <p className="mt-3 text-muted-foreground leading-relaxed text-pretty">{description}</p>}
      </div>
      {children}
    </div>
  )
}
