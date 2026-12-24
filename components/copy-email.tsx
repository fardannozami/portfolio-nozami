"use client"

import { Check, Copy } from "lucide-react"
import { useEffect, useRef, useState } from "react"

export function CopyEmail({ email }: { email: string }) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle")
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)

  useEffect(() => () => clearTimeout(timer.current), [])

  const show = (next: "copied" | "failed") => {
    clearTimeout(timer.current)
    setState(next)
    timer.current = setTimeout(() => setState("idle"), 1500)
  }

  const copy = async () => {
    show("copied")
    try {
      await navigator.clipboard.writeText(email)
    } catch {
      show("failed")
    }
  }

  const Icon = state === "copied" ? Check : Copy

  return (
    <button type="button" onClick={copy} className="btn btn-secondary min-w-[132px]" aria-live="polite">
      <Icon className="size-4 text-ink-10" />
      {state === "idle" ? "Copy email" : state === "copied" ? "Copied" : "Copy failed"}
    </button>
  )
}
