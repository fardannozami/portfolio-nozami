import type React from "react"

interface SectionHeadingProps {
  title: string
  description?: string
  children?: React.ReactNode
}

export function SectionHeading({ title, description, children }: SectionHeadingProps) {
  return (
    <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
      <div>
        <h2 className="text-section tracking-[-0.015em]">{title}</h2>
        {description && <p className="mt-1.5 max-w-[74ch] text-pretty text-ink-11">{description}</p>}
      </div>
      {children}
    </div>
  )
}
