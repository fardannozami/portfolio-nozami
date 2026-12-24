import { profile } from "@/lib/profile"

export function Footer() {
  return (
    <footer className="hairline-t pb-[env(safe-area-inset-bottom)]">
      <div className="page flex h-16 items-center justify-between gap-4 text-meta text-ink-10">
        <p>
          © {new Date().getUTCFullYear()} {profile.name}
        </p>
        <a href="#top" className="flex h-11 items-center underline-offset-4 hover:text-ink-12 hover:underline">
          Back to top
        </a>
      </div>
    </footer>
  )
}
