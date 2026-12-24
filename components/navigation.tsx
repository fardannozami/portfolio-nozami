"use client"

import { profile } from "@/lib/profile"
import Image from "next/image"
import Link from "next/link"
import { useEffect, useState } from "react"
import { ThemeToggle } from "./theme-toggle"

const navItems = [
  { name: "Projects", href: "/#projects" },
  { name: "Experience", href: "/#experience" },
  { name: "Skills", href: "/#skills" },
  { name: "Writing", href: "/blog" },
  { name: "Contact", href: "/#contact" },
]

const barClass =
  "absolute left-3 h-[1.5px] w-5 rounded-full bg-ink-12 transition-[translate,rotate] duration-150 ease-out"

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    if (!isOpen) return

    const desktop = window.matchMedia("(width >= 48rem)")
    const close = () => setIsOpen(false)
    const onKeyDown = (event: KeyboardEvent) => event.key === "Escape" && close()

    document.body.style.overflow = "hidden"
    desktop.addEventListener("change", close)
    window.addEventListener("keydown", onKeyDown)
    return () => {
      document.body.style.overflow = ""
      desktop.removeEventListener("change", close)
      window.removeEventListener("keydown", onKeyDown)
    }
  }, [isOpen])

  return (
    <header className="hairline-b sticky top-0 z-40 bg-ground pt-[env(safe-area-inset-top)]">
      <div className="page flex h-14 items-center justify-between">
        <Link
          href="/"
          onClick={() => setIsOpen(false)}
          className="-ml-1 flex h-11 items-center gap-2 rounded-md px-1 tracking-[-0.01em]"
        >
          {/* The mark sits high in a square canvas, so crop to it. */}
          <span className="relative block h-5 w-9 overflow-hidden">
            <Image
              src="/ajitama.png"
              alt=""
              width={47}
              height={47}
              className="absolute -left-[5px] -top-[9px] max-w-none"
              priority
            />
          </span>
          {profile.shortName}
        </Link>

        <div className="flex items-center gap-1">
          <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="btn btn-ghost px-3! text-ink-11 hover:text-ink-12"
              >
                {item.name}
              </Link>
            ))}
          </nav>
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setIsOpen((open) => !open)}
            className="btn relative -mr-3 size-11 p-0! md:hidden"
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
          >
            <span className={`${barClass} ${isOpen ? "rotate-45" : "-translate-y-[3.5px]"}`} />
            <span className={`${barClass} ${isOpen ? "-rotate-45" : "translate-y-[3.5px]"}`} />
          </button>
        </div>
      </div>

      <nav
        id="mobile-menu"
        aria-label="Mobile"
        inert={!isOpen}
        className={`absolute inset-x-0 top-full h-[calc(100dvh-3.5rem-env(safe-area-inset-top))] overflow-y-auto bg-ground transition-[opacity,translate,visibility] ease-out md:hidden ${
          isOpen ? "visible opacity-100 duration-150" : "invisible -translate-y-1 opacity-0 duration-[120ms]"
        }`}
      >
        <ul className="page pt-2">
          {navItems.map((item) => (
            <li key={item.name} className="hairline-b">
              <Link
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="flex h-14 items-center text-title active:text-ink-10"
              >
                {item.name}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
