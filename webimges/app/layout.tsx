import type { Metadata, Viewport } from "next"
import { Anton, Manrope } from "next/font/google"
import { images, siteUrl } from "@/lib/site"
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
  "Personal trainer in Eldoret, Kenya. Anne coaches one-to-one strength training, online fitness programmes and practical nutrition. Book on WhatsApp today."
const title = "Personal Trainer in Eldoret | BeAnneStoppable"

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: title,
    template: "%s | BeAnneStoppable",
  },
  description,
  applicationName: "BeAnneStoppable",
  keywords: [
    "personal trainer Eldoret",
    "personal training Eldoret",
    "fitness coach Eldoret",
    "female personal trainer Eldoret",
    "strength training Eldoret",
    "strength and conditioning coach Kenya",
    "gym coach Eldoret",
    "one-on-one personal training Kenya",
    "online fitness coach Kenya",
    "online personal training Kenya",
    "nutrition coach Eldoret",
    "weight training coach Eldoret",
    "personal trainer Uasin Gishu",
    "BeAnneStoppable",
  ],
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    title,
    description,
    type: "website",
    locale: "en_KE",
    siteName: "BeAnneStoppable",
    url: "/",
    images: [
      {
        url: images.hero,
        alt: "Anne, personal trainer in Eldoret, Kenya, training with dumbbells",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [images.hero],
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
