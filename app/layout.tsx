import type { Metadata, Viewport } from "next"
import { Inter } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-inter",
})

const SITE_URL = "https://www.ultadiscounts.com"
const SITE_NAME = "Ulta $500 Gift Card"
const TITLE = "Ulta Gift Card"
const DESCRIPTION =
  "Follow the steps below to receive your $500 gift card. Complete each step to qualify. Verification is required before your $500 gift card is issued."

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  applicationName: SITE_NAME,
  keywords: [
    "Ulta $500 gift card",
    "Ulta gift card",
    "Ulta promo code",
    "Ulta deals",
    "Ulta $500 gift card program",
    "Ulta holiday savings",
    "skincare",
    "makeup",
    "fragrance",
    "hair care",
    "beauty",
    "cosmetics",
    "holiday shopping deals",
  ],
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  category: "shopping",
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
    },
  },
  generator: "v0.app",
  openGraph: {
    type: "website",
    url: SITE_URL,
    title: TITLE,
    description: DESCRIPTION,
    siteName: SITE_NAME,
    locale: "en_US",
    images: [
      {
        url: "/images/ulta-gift-card.png",
        width: 1168,
        height: 880,
        alt: "Ulta Beauty $500 gift card with an orange ribbon and bow",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/images/ulta-gift-card.png"],
  },
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
    apple: "/icon.svg",
  },
  other: {
    "apple-mobile-web-app-title": SITE_NAME,
  },
}

export const viewport: Viewport = {
  themeColor: "#FFFFFF",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
  userScalable: true,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={inter.variable} style={{ backgroundColor: "#FFFFFF", colorScheme: "light" }}>
      <body className="font-sans antialiased" style={{ backgroundColor: "#FFFFFF", color: "#111213" }}>
        {children}
        {process.env.NODE_ENV === "production" && <Analytics />}
      </body>
    </html>
  )
}
