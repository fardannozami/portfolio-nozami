import Markdown, { type Components } from "react-markdown"
import remarkGfm from "remark-gfm"
import { CodeBlock } from "./code-block"

// The page title is the only h1, so headings in an article start at h2.
const components: Components = {
  h1: ({ children }) => <h2 className="mb-3 mt-12 text-section tracking-[-0.015em]">{children}</h2>,
  h2: ({ children }) => <h2 className="mb-3 mt-12 text-section tracking-[-0.015em]">{children}</h2>,
  h3: ({ children }) => <h3 className="mb-2 mt-8 text-[19px] leading-7">{children}</h3>,
  h4: ({ children }) => <h4 className="mb-2 mt-6">{children}</h4>,
  p: ({ children }) => <p className="mb-5 text-pretty">{children}</p>,
  strong: ({ children }) => <strong className="font-semibold text-ink-12">{children}</strong>,
  a: ({ href, children }) => (
    <a
      href={href}
      className="text-link [overflow-wrap:anywhere]"
      {...(href?.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })}
    >
      {children}
    </a>
  ),
  ul: ({ children }) => (
    <ul className="mb-5 list-disc space-y-1.5 pl-6 marker:text-ink-10 [&_:is(p,ul,ol)]:mb-0 [&_:is(ul,ol)]:mt-1.5">
      {children}
    </ul>
  ),
  ol: ({ children, start }) => (
    <ol
      start={start}
      className="mb-5 list-decimal space-y-1.5 pl-6 marker:text-ink-10 [&_:is(p,ul,ol)]:mb-0 [&_:is(ul,ol)]:mt-1.5"
    >
      {children}
    </ol>
  ),
  blockquote: ({ children }) => (
    <blockquote className="mb-5 rounded-lg bg-ink-3 px-5 py-4 [&>:last-child]:mb-0">{children}</blockquote>
  ),
  hr: () => <hr className="hairline-t my-8 border-x-0 border-b-0" />,
  img: ({ src, alt }) => (
    // eslint-disable-next-line @next/next/no-img-element -- dimensions of article images are unknown
    <img src={src} alt={alt ?? ""} loading="lazy" className="my-6 h-auto w-full rounded-lg" />
  ),
  table: ({ children }) => (
    <div className="hairline-t hairline-b mb-6 overflow-x-auto">
      <table className="min-w-full border-collapse text-body leading-6 text-ink-11">{children}</table>
    </div>
  ),
  th: ({ children }) => <th className="py-2.5 pr-6 text-left font-normal text-ink-12">{children}</th>,
  td: ({ children }) => <td className="hairline-t py-2.5 pr-6 align-top">{children}</td>,
  code: ({ children }) => (
    <code className="rounded bg-ink-3 px-1.5 py-0.5 font-mono text-[0.86em] text-ink-12 [overflow-wrap:anywhere]">
      {children}
    </code>
  ),
  // Fenced blocks: read the source from the tree, so the inline `code` style never applies.
  pre: ({ node }) => {
    const code = node?.children[0]
    if (code?.type !== "element") return null

    const text = code.children.map((child) => (child.type === "text" ? child.value : "")).join("")
    const className = code.properties.className
    const language = Array.isArray(className) ? String(className[0]).replace("language-", "") : "text"

    return <CodeBlock code={text.trimEnd()} language={language} />
  },
}

export function MarkdownRenderer({ content }: { content: string }) {
  return (
    <div className="text-[17px] leading-7 text-ink-11 [&_:is(h2,h3,h4)]:text-ink-12">
      <Markdown remarkPlugins={[remarkGfm]} components={components}>
        {content}
      </Markdown>
    </div>
  )
}
