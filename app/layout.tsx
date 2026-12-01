import { ThemeProvider } from "@/components/theme-provider"
import { Analytics } from "@vercel/analytics/next"
import type { Metadata } from "next"
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google"
import type React from "react"
import "./globals.css"

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" })
const jetbrainsMono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains-mono" })
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-space-grotesk" })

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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${jetbrainsMono.variable} ${spaceGrotesk.variable} font-sans antialiased`}>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem disableTransitionOnChange>
          {children}
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  )
}
