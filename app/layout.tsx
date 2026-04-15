import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "Mini LMS — Прогресс студентов",
  description: "Платформа мониторинга прогресса IT-студентов",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ru">
      <body className="antialiased bg-gray-50 text-gray-900">
        {children}
      </body>
    </html>
  )
}
