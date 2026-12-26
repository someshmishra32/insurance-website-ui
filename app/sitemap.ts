import { MetadataRoute } from "next"
import { SITE_CONFIG } from "@/lib/site-config"

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_CONFIG.domain

  const staticPages = [
    "",
    "/about",
    "/book",
    "/compare",
    "/investments",
    "/life-stages",
    "/motor-insurance",
    "/learn",
    "/calculator",
    "/policy-check",
    "/ai-assistant",
    "/claims",
    "/faq",
    "/testimonials",
    "/transparency",
    "/whatsapp-us",
    "/links",
    "/privacy-policy",
    "/terms",
    "/disclaimer",
  ]

  const blogArticles = [
    "/blog",
    "/blog/best-health-insurance-plans-for-senior-citizens-in-2024",
    "/blog/critical-illness-riders",
    "/blog/family-floater-vs-individual-health-plans",
    "/blog/gst-relief-insurance-2025",
    "/blog/health-insurance-for-diabetics",
    "/blog/how-much-life-insurance-cover-do-you-really-need",
    "/blog/how-to-file-insurance-claims-successfully",
    "/blog/maternity-coverage-in-health-insurance",
    "/blog/mission-2047-insurance-for-all",
    "/blog/pre-existing-disease-coverage",
    "/blog/term-vs-whole-life-insurance",
    "/blog/top-5-things-to-check-before-buying-health-insurance",
    "/blog/top-7-reasons-why-insurance-claims-get-rejected",
    "/blog/understanding-co-payment-and-deductibles-in-health-insurance",
    "/blog/sip-vs-fd-where-to-invest",
    "/blog/swp-for-monthly-retirement-income",
    "/blog/pms-eligibility-and-guide-india",
    "/blog/motor-insurance-zero-dep-addons-guide",
  ]

  const staticRoutes = staticPages.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority:
      route === ""
        ? 1.0
        : route === "/investments" || route === "/motor-insurance" || route === "/compare"
          ? 0.9
          : 0.8,
  }))

  const blogRoutes = blogArticles.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: route === "/blog" ? 0.8 : 0.7,
  }))

  return [...staticRoutes, ...blogRoutes]
}
