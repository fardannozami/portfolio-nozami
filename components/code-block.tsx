"use client"

import { useState } from "react"
import { Check, Copy } from "lucide-react"

interface CodeBlockProps {
  code: string
  language: string
}

// Simple syntax highlighting
function highlightCode(code: string, language: string): string {
  let highlighted = code
    // Escape HTML
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")

  // Use placeholders so later replacements don't touch already injected HTML
  const placeholders: { token: string; value: string }[] = []
  const addPlaceholder = (value: string) => {
    const token = `@@PLACEHOLDER_${placeholders.length}@@`
    placeholders.push({ token, value })
    return token
  }

  // Keywords based on language
  const keywords: Record<string, string[]> = {
    php: [
      "namespace",
      "use",
      "class",
      "function",
      "public",
      "private",
      "protected",
      "return",
      "if",
      "else",
      "foreach",
      "for",
      "while",
      "new",
      "extends",
      "implements",
      "static",
      "const",
      "array",
    ],
    go: [
      "package",
      "import",
      "func",
      "type",
      "struct",
      "interface",
      "return",
      "if",
      "else",
      "for",
      "range",
      "go",
      "defer",
      "chan",
      "make",
      "var",
      "const",
      "select",
      "case",
      "default",
    ],
    sql: [
      "SELECT",
      "FROM",
      "WHERE",
      "JOIN",
      "LEFT",
      "RIGHT",
      "INNER",
      "ON",
      "CREATE",
      "INDEX",
      "TABLE",
      "INSERT",
      "UPDATE",
      "DELETE",
      "GROUP",
      "BY",
      "ORDER",
      "HAVING",
      "COUNT",
      "AND",
      "OR",
      "AS",
      "USING",
      "GIN",
      "DESC",
      "ASC",
      "EXPLAIN",
      "ANALYZE",
    ],
    bash: ["cd", "composer", "php", "artisan", "npm", "yarn", "git"],
    javascript: [
      "const",
      "let",
      "var",
      "function",
      "return",
      "if",
      "else",
      "for",
      "while",
      "async",
      "await",
      "import",
      "export",
      "from",
      "class",
      "new",
    ],
    typescript: [
      "const",
      "let",
      "var",
      "function",
      "return",
      "if",
      "else",
      "for",
      "while",
      "async",
      "await",
      "import",
      "export",
      "from",
      "class",
      "new",
      "interface",
      "type",
    ],
  }

  const langKeywords = keywords[language] || []

  // Capture comments first so we don't highlight inside them
  highlighted = highlighted.replace(/(\/\/.*$|\/\*[\s\S]*?\*\/|#.*$|--.*$)/gm, (match) =>
    addPlaceholder(`<span class="text-[#918f9a]">${match}</span>`),
  )

  // Capture strings separately to keep other rules out of them
  highlighted = highlighted.replace(/(["'`])(?:(?=(\\?))\2.)*?\1/g, (match) =>
    addPlaceholder(`<span class="text-[#a5d6b4]">${match}</span>`),
  )

  // Highlight keywords
  if (langKeywords.length) {
    const keywordPattern = langKeywords.map((keyword) => keyword.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")
    const regex = new RegExp(`\\b(${keywordPattern})\\b`, "gi")
    highlighted = highlighted.replace(regex, (match) =>
      addPlaceholder(`<span class="text-[#d0b4f5]">${match}</span>`),
    )
  }

  // Highlight numbers
  highlighted = highlighted.replace(/\b(\d+)\b/g, (match) =>
    addPlaceholder(`<span class="text-[#f0c08a]">${match}</span>`),
  )

  // Highlight function calls
  highlighted = highlighted.replace(/\b([a-zA-Z_][a-zA-Z0-9_]*)\s*\(/g, (_match, func) =>
    addPlaceholder(`<span class="text-[#a9c7f7]">${func}</span>(`),
  )

  // Restore captured segments
  placeholders.forEach(({ token, value }) => {
    highlighted = highlighted.replace(token, value)
  })

  return highlighted
}

export function CodeBlock({ code, language }: CodeBlockProps) {
  const [copied, setCopied] = useState(false)

  const copyToClipboard = async () => {
    setCopied(true)
    try {
      await navigator.clipboard.writeText(code)
      setTimeout(() => setCopied(false), 1500)
    } catch {
      setCopied(false)
    }
  }

  const highlighted = highlightCode(code, language)

  // Dark in both themes: the syntax colours are tuned for one ground.
  return (
    <div className="my-6 overflow-hidden rounded-lg bg-[#1a191b] text-[#eeeef0] shadow-[0_0_0_0.5px_#3c393f]">
      <div className="flex h-11 items-center justify-between pl-4 pr-1.5">
        <span className="font-mono text-[13px] text-[#918f9a]">{language}</span>
        <button
          type="button"
          onClick={copyToClipboard}
          className="btn h-8! gap-1.5 px-2.5! text-[13px] text-[#b5b2bc] hover:bg-[#2b292d] hover:text-[#eeeef0] pointer-coarse:h-11!"
        >
          {copied ? <Check className="size-3.5" /> : <Copy className="size-3.5" />}
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <pre className="overflow-x-auto px-4 pb-4 pt-1 text-[13px] leading-5">
        <code className="font-mono" dangerouslySetInnerHTML={{ __html: highlighted }} />
      </pre>
    </div>
  )
}
