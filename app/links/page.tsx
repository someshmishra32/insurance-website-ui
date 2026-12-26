import type { Metadata } from "next"
import Link from "next/link"
import {
  Activity,
  ArrowUpRight,
  Calculator,
  CalendarCheck,
  Car,
  Instagram,
  LifeBuoy,
  MessageCircle,
  ShieldCheck,
  TrendingUp,
} from "lucide-react"
import { SITE_CONFIG, getWhatsAppUrl } from "@/lib/site-config"

export const metadata: Metadata = {
  title: "Quick Links | Instagram Bio & WhatsApp Hub",
  description:
    "Quick access to Life Cover Now's Free Premium Calculator, Policy Health Check, Appointment Booking, Investments Hub, Renewal/Claim Help & WhatsApp Business.",
}

export default function BioLinksPage() {
  const links = [
    {
      title: "Book Free 1-on-1 Call",
      subtitle: "Pick your date & time slot • Multi-service",
      href: "/book",
      external: false,
      icon: CalendarCheck,
      highlight: true,
    },
    {
      title: "Financial Roadmap by Age",
      subtitle: "20s, 30s, 40s, Self-Employed & 60+ Retirement",
      href: "/life-stages",
      external: false,
      icon: ShieldCheck,
    },
    {
      title: "Ask AI Assistant (24/7)",
      subtitle: "Instant Insurance & Wealth answers",
      href: "/ai-assistant",
      external: false,
      icon: Calculator,
    },
    {
      title: "Free Premium Calculator",
      subtitle: "Term Life • Health • Motor estimate",
      href: "/#tools-hub",
      external: false,
      icon: Calculator,
    },
    {
      title: "Policy Health Check (20 sec)",
      subtitle: "Spot room rent caps & hidden gaps",
      href: "/policy-check",
      external: false,
      icon: Activity,
    },
    {
      title: "SIP, Mutual Funds, PMS, SWP & Bonds",
      subtitle: "Build wealth & monthly retirement income",
      href: "/investments",
      external: false,
      icon: TrendingUp,
    },
    {
      title: "Motor Insurance & Renewal",
      subtitle: "Car, EV & Bike Zero-Dep quotes",
      href: "/motor-insurance",
      external: false,
      icon: Car,
    },
    {
      title: "Renew / Claim Assistance",
      subtitle: "Direct help on WhatsApp Business",
      href: getWhatsAppUrl("Hi! I need assistance with a policy renewal or insurance claim."),
      external: true,
      icon: LifeBuoy,
    },
    {
      title: "Chat on WhatsApp Business",
      subtitle: SITE_CONFIG.phoneDisplay,
      href: getWhatsAppUrl("Hi! I came from your Instagram bio link and would like guidance."),
      external: true,
      icon: MessageCircle,
      whatsapp: true,
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#123E78] via-[#1E5FAF] to-[#4FA9D9] py-10 px-4">
      <main id="main-content" className="mx-auto max-w-md space-y-6">
        {/* Profile Header */}
        <div className="text-center text-white space-y-3">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-2xl bg-white p-2 shadow-xl ring-4 ring-[#FFB347]/50">
            <img src="/logo.png" alt={SITE_CONFIG.name} className="h-full w-full object-contain" />
          </div>
          <div>
            <h1 className="text-2xl font-extrabold tracking-tight">
              Life Cover <span className="text-[#FFB347]">Now</span>
            </h1>
            <p className="text-xs font-semibold text-sky-100 mt-1">
              {SITE_CONFIG.advisorName} • {SITE_CONFIG.partnerAffiliation} Associate
            </p>
            <p className="text-xs text-sky-100/85 mt-1 max-w-xs mx-auto">
              Insurance (Life, Term, Health, Motor) &amp; Wealth (SIP, Mutual Funds, PMS, SWP, Bonds)
            </p>
          </div>
          <div className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-[11px] font-semibold backdrop-blur-sm border border-white/20">
            <ShieldCheck className="h-3.5 w-3.5 text-[#FFB347]" />
            {SITE_CONFIG.stats.families} Families • {SITE_CONFIG.stats.rating} Rating
          </div>
        </div>

        {/* Link Stack */}
        <div className="space-y-3">
          {links.map((item) => {
            const Icon = item.icon
            const className = item.highlight
              ? "flex items-center justify-between gap-3 rounded-2xl bg-gradient-to-r from-[#F57C00] to-[#FF9800] p-4 text-white shadow-xl hover:scale-[1.02] transition-all"
              : item.whatsapp
                ? "flex items-center justify-between gap-3 rounded-2xl bg-[#25D366] p-4 text-white shadow-lg hover:scale-[1.02] transition-all"
                : "flex items-center justify-between gap-3 rounded-2xl bg-white p-4 text-slate-900 shadow-lg hover:scale-[1.02] transition-all"

            const inner = (
              <>
                <div className="flex items-center gap-3.5 min-w-0">
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
                      item.highlight || item.whatsapp
                        ? "bg-white/20 text-white"
                        : "bg-[#E8F4FC] text-[#1E5FAF]"
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="min-w-0 text-left">
                    <p className="font-bold text-sm leading-tight">{item.title}</p>
                    <p
                      className={`text-xs mt-0.5 truncate ${
                        item.highlight || item.whatsapp ? "text-white/90" : "text-slate-500"
                      }`}
                    >
                      {item.subtitle}
                    </p>
                  </div>
                </div>
                <ArrowUpRight
                  className={`h-4 w-4 shrink-0 ${
                    item.highlight || item.whatsapp ? "text-white" : "text-[#1E5FAF]"
                  }`}
                />
              </>
            )

            return item.external ? (
              <a
                key={item.title}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className={className}
              >
                {inner}
              </a>
            ) : (
              <Link key={item.title} href={item.href} className={className}>
                {inner}
              </Link>
            )
          })}
        </div>

        {/* Footer Social */}
        <div className="pt-2 text-center">
          <a
            href={SITE_CONFIG.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-4 py-2 text-xs font-semibold text-white hover:bg-white/25 transition-colors border border-white/20"
          >
            <Instagram className="h-4 w-4 text-[#FFB347]" />
            Follow {SITE_CONFIG.instagramHandle}
          </a>
        </div>
      </main>
    </div>
  )
}
