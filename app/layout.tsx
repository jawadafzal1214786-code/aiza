import type { Metadata, Viewport } from "next"
import { Noto_Nastaliq_Urdu, Geist_Mono } from "next/font/google"
import "./globals.css"

const nastaliq = Noto_Nastaliq_Urdu({
  subsets: ["arabic"],
  variable: "--font-nastaliq",
  display: "swap",
})

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
})

export const metadata: Metadata = {
  title: "عائزہ - اے آئی معاون",
  description: "عائزہ آپ کی اردو زبان میں ذہین مددگار ہے۔ کوئی بھی سوال پوچھیں، عائزہ آپ کی مدد کے لیے حاضر ہے۔",
}

export const viewport: Viewport = {
  themeColor: "#1a8a7a",
  width: "device-width",
  initialScale: 1,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ur" dir="rtl">
      <body className={`${nastaliq.variable} ${geistMono.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  )
}
