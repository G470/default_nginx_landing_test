import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "Default Landing",
  description: "Default landing",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}

