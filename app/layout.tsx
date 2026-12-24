import { ThemeProvider } from "@/components/theme-provider"
import { Analytics } from "@vercel/analytics/next"
import type { Metadata, Viewport } from "next"
import { JetBrains_Mono, Schibsted_Grotesk } from "next/font/google"
import type React from "react"
import "./globals.css"

const schibsted = Schibsted_Grotesk({ subsets: ["latin"], variable: "--font-schibsted" })
const jetbrainsMono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains-mono" })

export const metadata: Metadata = {
  metadataBase: new URL("https://ajitama.dev"),
  title: {
    default: "Fardan Nozami Ajitama - Backend Developer",
    template: "%s | Fardan Nozami Ajitama",
  },
  description:
    "Backend Engineer with 4+ years of experience specializing in Golang, building scalable REST APIs and production systems serving 15,000+ active users.",
  icons: {
    icon: "/ajitama.png",
    shortcut: "/ajitama.png",
    apple: "/ajitama.png",
  },
  openGraph: {
    title: "Fardan Nozami Ajitama - Backend Developer",
    description:
      "Backend Engineer with 4+ years of experience specializing in Golang, building scalable REST APIs and production systems serving 15,000+ active users.",
    url: "/",
    siteName: "Fardan Nozami Ajitama",
    locale: "id_ID",
    type: "website",
    images: [
      {
        url: "/ajitama.png",
        width: 512,
        height: 512,
        alt: "Fardan Nozami Ajitama portrait",
      },
    ],
  },
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#faf9fb" },
    { media: "(prefers-color-scheme: dark)", color: "#121113" },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${schibsted.variable} ${jetbrainsMono.variable} font-sans antialiased`}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          {children}
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  )
}
