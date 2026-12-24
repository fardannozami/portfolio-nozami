import { cn } from "@/lib/utils"
import type React from "react"

interface SectionHeadingProps {
  title: string
  description?: string
  className?: string
  children?: React.ReactNode
}

export function SectionHeading({ title, description, className, children }: SectionHeadingProps) {
  return (
    <div className={cn("mb-12 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between", className)}>
      <div className="max-w-2xl">
        <h2 className="font-display text-4xl font-bold tracking-tight text-foreground sm:text-5xl">{title}</h2>
        {description && <p className="mt-4 text-lg leading-relaxed text-muted-foreground text-pretty">{description}</p>}
      </div>
      {children}
    </div>
  )
}
