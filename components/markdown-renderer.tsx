import type React from "react"
import { CodeBlock } from "./code-block"
import { Separator } from "./ui/separator"

const HR_REGEX = /^\s*([*_-])(\s*\1){2,}\s*$/

interface MarkdownRendererProps {
  content: string
}

function isTableRow(line: string) {
  return /^\s*\|(.+)\|\s*$/.test(line.trim())
}

function isTableSeparator(line: string) {
  return /^\s*\|(?:\s*:?-+:?\s*\|)+\s*$/.test(line.trim())
}

function parseTableCells(line: string) {
  return line
    .trim()
    .replace(/^\||\|$/g, "")
    .split("|")
    .map((cell) => cell.trim())
}

function formatInline(text: string) {
  // Preserve inline code before applying other formatting
  const placeholders: string[] = []
  let rendered = text.replace(/`([^`]+)`/g, (_match, code) => {
    const placeholder = `__CODE_PLACEHOLDER_${placeholders.length}__`
    placeholders.push(
      `<code class="rounded bg-ink-3 px-1.5 py-0.5 font-mono text-[0.86em] text-ink-12 [overflow-wrap:anywhere]">${code}</code>`,
    )
    return placeholder
  })

  // Bold text wrapped with **...**
  rendered = rendered.replace(/\*\*(.+?)\*\*/g, '<strong class="font-semibold text-ink-12">$1</strong>')

  // Unescape ordered-list style markers like "2\." that may come from external sources
  rendered = rendered.replace(/(\d+)\\\./g, "$1.")

  // Restore inline code blocks
  placeholders.forEach((html, index) => {
    rendered = rendered.replace(`__CODE_PLACEHOLDER_${index}__`, html)
  })

  return rendered
}

export function MarkdownRenderer({ content }: MarkdownRendererProps) {
  // Parse markdown and render with code blocks
  const renderContent = () => {
    const parts: React.ReactNode[] = []
    const lines = content.split("\n")
    let i = 0

    while (i < lines.length) {
      const line = lines[i]

      // Horizontal Rule (supports ---, ***, ___ and * * *, - - - , etc.)
      if (HR_REGEX.test(line)) {
        parts.push(<Separator key={i} className="my-8" />)
        i++
        continue
      }

      // Check for code block
      if (line.trim().startsWith("```")) {
        const language = line.trim().replace("```", "") || "text"
        const codeLines: string[] = []
        i++

        while (i < lines.length && !lines[i].trim().startsWith("```")) {
          codeLines.push(lines[i])
          i++
        }

        parts.push(<CodeBlock key={i} code={codeLines.join("\n").trim()} language={language} />)
        i++
        continue
      }

      // Unordered list (supports * and -, including indented ones)
      const ulMatch = line.match(/^(\s*)(\*|-)\s+(.*)$/)
      if (ulMatch) {
        const items: React.ReactNode[] = []
        let currentIndex = i

        while (currentIndex < lines.length) {
          const currentLine = lines[currentIndex]
          
          // Skip blank lines but continue the list if the next line matches
          if (!currentLine.trim()) {
            currentIndex++
            continue
          }

          const match = currentLine.match(/^(\s*)(\*|-)\s+(.*)$/)
          if (!match || HR_REGEX.test(currentLine)) break

          const indentLevel = Math.floor(match[1].length / 2)
          items.push(
            <li 
              key={`${currentIndex}-li`} 
              className="list-disc mb-1"
              style={{ marginLeft: `${indentLevel * 1.5}rem` }}
              dangerouslySetInnerHTML={{ __html: formatInline(match[3]) }} 
            />,
          )
          currentIndex++
        }

        parts.push(
          <ul key={`${i}-ul`} className="mb-5 space-y-1.5 pl-6 marker:text-ink-10">
            {items}
          </ul>,
        )
        i = currentIndex
        continue
      }

      // Ordered list (supports indented ones)
      const orderedMatch = line.match(/^(\s*)(\d+)\\?\.\s+(.*)$/)
      if (orderedMatch) {
        const startNumber = Number(orderedMatch[2])
        const items: React.ReactNode[] = []
        let currentIndex = i

        while (currentIndex < lines.length) {
          const currentLine = lines[currentIndex]
          
          // Skip blank lines but continue the list if the next line matches
          if (!currentLine.trim()) {
            currentIndex++
            continue
          }

          const match = currentLine.match(/^(\s*)(\d+)\\?\.\s+(.*)$/)
          if (!match || HR_REGEX.test(currentLine)) break

          const indentLevel = Math.floor(match[1].length / 2)
          items.push(
            <li 
              key={`${currentIndex}-li`} 
              className="list-decimal mb-1"
              style={{ marginLeft: `${indentLevel * 1.5}rem` }}
              dangerouslySetInnerHTML={{ __html: formatInline(match[3]) }} 
            />,
          )
          currentIndex++
        }

        parts.push(
          <ol key={`${i}-ol`} start={startNumber} className="mb-5 space-y-1.5 pl-6 marker:text-ink-10">
            {items}
          </ol>,
        )
        i = currentIndex
        continue
      }

      // Table
      if (isTableRow(line)) {
        const headerLine = line
        let currentIndex = i + 1

        // Skip blank lines to find the separator row
        while (currentIndex < lines.length && !lines[currentIndex].trim()) currentIndex++

        if (currentIndex < lines.length && isTableSeparator(lines[currentIndex])) {
          const headerCells = parseTableCells(headerLine)
          const rows: React.ReactNode[] = []
          currentIndex++

          while (currentIndex < lines.length) {
            const rowLine = lines[currentIndex]
            if (!rowLine.trim()) {
              currentIndex++
              continue
            }

            if (!isTableRow(rowLine)) break

            const cells = parseTableCells(rowLine)
            rows.push(
              <tr key={`${currentIndex}-tr`} className="hairline-t">
                {cells.map((cell, cellIndex) => (
                  <td
                    key={`${currentIndex}-td-${cellIndex}`}
                    className="py-2.5 pr-6 align-top"
                    dangerouslySetInnerHTML={{ __html: formatInline(cell) }}
                  />
                ))}
              </tr>,
            )
            currentIndex++
          }

          parts.push(
            <div key={`${i}-table`} className="hairline-t hairline-b mb-6 overflow-x-auto">
              <table className="min-w-full border-collapse text-body leading-6 text-ink-11">
                <thead>
                  <tr>
                    {headerCells.map((cell, cellIndex) => (
                      <th
                        key={`${i}-th-${cellIndex}`}
                        className="py-2.5 pr-6 text-left font-normal text-ink-12"
                        dangerouslySetInnerHTML={{ __html: formatInline(cell) }}
                      />
                    ))}
                  </tr>
                </thead>
                <tbody>{rows}</tbody>
              </table>
            </div>,
          )
          i = currentIndex
          continue
        }
      }

      // Heading 1
      if (line.startsWith("# ")) {
        parts.push(
          <h1
            key={i}
            className="mb-3 mt-12 text-section tracking-[-0.015em]"
            dangerouslySetInnerHTML={{ __html: formatInline(line.replace("# ", "")) }}
          />,
        )
        i++
        continue
      }

      // Heading 2
      if (line.startsWith("## ")) {
        parts.push(
          <h2
            key={i}
            className="mb-3 mt-12 text-section tracking-[-0.015em]"
            dangerouslySetInnerHTML={{ __html: formatInline(line.replace("## ", "")) }}
          />,
        )
        i++
        continue
      }

      // Heading 3
      if (line.startsWith("### ")) {
        parts.push(
          <h3
            key={i}
            className="mb-2 mt-8 text-[19px] leading-7"
            dangerouslySetInnerHTML={{ __html: formatInline(line.replace("### ", "")) }}
          />,
        )
        i++
        continue
      }

      // Regular paragraph
      if (line.trim()) {
        parts.push(
          <p
            key={i}
            className="mb-5 text-pretty"
            dangerouslySetInnerHTML={{ __html: formatInline(line) }}
          />,
        )
      }

      i++
    }

    return parts
  }

  return <div className="text-[17px] leading-7 text-ink-11 [&_:is(h1,h2,h3)]:text-ink-12">{renderContent()}</div>
}
