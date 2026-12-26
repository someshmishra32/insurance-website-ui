import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { AnalyticsTracker } from "@/components/analytics-tracker"
import { FloatingWhatsApp } from "@/components/floating-whatsapp"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { SITE_CONFIG } from "@/lib/site-config"
import { RootLayoutClient } from "./layout-client"

import "./globals.css"

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" })

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.domain),
  title: {
    default: "Life Cover Now | Insurance & Wealth Management Advisory in India",
    template: "%s | Life Cover Now",
  },
  description:
    "Compare Life, Term, Health & Motor insurance and plan SIP, Mutual Funds, PMS, SWP & Bonds. Use free Premium & Policy Health Check calculators and book a consultation.",
  keywords:
    "insurance advisor India, term insurance calculator, policy health check, health insurance, motor insurance, SIP planning, mutual funds, PMS, SWP, bonds, wealth management, Bajaj Capital associate",
  generator: "v0.app",
  icons: {
    icon: "/icon.svg?v=2",
  },
  alternates: {
    canonical: SITE_CONFIG.domain,
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_CONFIG.domain,
    siteName: SITE_CONFIG.name,
    title: "Life Cover Now | Insurance & Wealth Management Advisory",
    description:
      "Calculate Term, Health & Motor premiums, check your Policy Health Score, and explore SIP, Mutual Funds, PMS, SWP & Bonds. Trusted by 1,000+ families.",
    images: [
      {
        url: "/images/community_trust.png",
        width: 1200,
        height: 630,
        alt: "Life Cover Now — Insurance & Wealth Management Advisory",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Life Cover Now | Insurance & Wealth Management Advisory",
    description:
      "Free Premium & Policy Health Check calculators + Life, Term, Health, Motor Insurance, SIP, Mutual Funds, PMS, SWP & Bonds.",
    images: ["/images/community_trust.png"],
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FinancialService",
    name: SITE_CONFIG.name,
    url: SITE_CONFIG.domain,
    logo: `${SITE_CONFIG.domain}/logo.png`,
    description:
      "Insurance & Wealth Management advisory offering Life, Term, Health & Motor insurance plus SIP, Mutual Funds, PMS, SWP & Bonds.",
    telephone: SITE_CONFIG.phoneDisplay,
    email: SITE_CONFIG.email,
    areaServed: "IN",
    sameAs: [SITE_CONFIG.instagramUrl, SITE_CONFIG.facebookUrl],
    parentOrganization: {
      "@type": "Organization",
      name: SITE_CONFIG.partnerAffiliation,
    },
  }

  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans antialiased`} suppressHydrationWarning>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <AnalyticsTracker />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 bg-primary text-primary-foreground px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 z-50"
        >
          Skip to main content
        </a>
        <Navigation />
        <RootLayoutClient>{children}</RootLayoutClient>
        <Footer />
        <FloatingWhatsApp />
        <Analytics />
      </body>
    </html>
  )
}
