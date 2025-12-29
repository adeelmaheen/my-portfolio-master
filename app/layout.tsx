import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { ThemeProvider } from "@/components/theme-provider"
import "./globals.css"

export const metadata: Metadata = {
  title: "John Doe | Portfolio",
  description: "A passionate Full-stack Developer crafting engaging and performant web experiences.",
  keywords: ["portfolio", "web development", "full-stack", "react", "next.js", "developer"],
  authors: [{ name: "John Doe" }],
  openGraph: {
    title: "John Doe | Portfolio",
    description: "A passionate Full-stack Developer crafting engaging and performant web experiences.",
    url: "https://yourportfolio.com", // Replace with your actual URL
    siteName: "John Doe's Portfolio",
    images: [
      {
        url: "/placeholder.svg?height=630&width=1200", // Replace with a custom OG image
        width: 1200,
        height: 630,
        alt: "John Doe's Portfolio",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "John Doe | Portfolio",
    description: "A passionate Full-stack Developer crafting engaging and performant web experiences.",
    images: ["/placeholder.svg?height=675&width=1200"], // Replace with a custom Twitter image
  },
  // metadataBase: new URL("http://localhost:3000"), // Replace with your actual domain in production
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={GeistSans.className}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
