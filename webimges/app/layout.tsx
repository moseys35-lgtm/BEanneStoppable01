import type { Metadata, Viewport } from "next"
import { Anton, Manrope } from "next/font/google"
import "./globals.css"

const anton = Anton({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-anton",
  display: "swap",
})

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
})

const description =
  "Personal training and fitness coaching in Eldoret, Kenya. Strength coaching, online programmes and nutrition support with Anne. Book by phone, WhatsApp or email."

export const metadata: Metadata = {
  title: "BeAnneStoppable | Personal Training & Fitness Coaching in Eldoret",
  description,
  keywords: [
    "personal trainer Eldoret",
    "fitness coach Eldoret",
    "gym coaching Kenya",
    "strength training Eldoret",
    "BeAnneStoppable",
  ],
  openGraph: {
    title: "BeAnneStoppable | Personal Training in Eldoret",
    description,
    type: "website",
    locale: "en_KE",
    siteName: "BeAnneStoppable",
    images: [
      "https://raw.githubusercontent.com/moseys35-lgtm/BEanneStoppable01/main/webimges/gallery4.jpeg",
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "BeAnneStoppable | Personal Training in Eldoret",
    description,
  },
}

export const viewport: Viewport = {
  themeColor: "#090c0b",
  colorScheme: "dark",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en-KE" className={`${anton.variable} ${manrope.variable} bg-background`}>
      <body className="bg-background font-sans text-foreground antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-signal focus:px-5 focus:py-3 focus:text-sm focus:font-bold focus:text-signal-foreground"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  )
}
