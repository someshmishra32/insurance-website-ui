"use client"

import { useState } from "react"
import Link from "next/link"
import { Activity, Calculator, TrendingUp, ArrowRight, Sparkles } from "lucide-react"
import { PremiumCalculatorWidget } from "@/components/premium-calculator-widget"
import { PolicyHealthWidget } from "@/components/policy-health-widget"
import { SipSwpCalculator } from "@/components/sip-swp-calculator"
import { Button } from "@/components/ui/button"

type ToolTab = "premium" | "health" | "wealth"

export function HomeToolsHub() {
  const [activeTab, setActiveTab] = useState<ToolTab>("premium")

  const tabs: { id: ToolTab; label: string; subtitle: string; icon: typeof Calculator; activeClass: string }[] = [
    {
      id: "premium",
      label: "Premium Calculator",
      subtitle: "Term • Health • Motor",
      icon: Calculator,
      activeClass: "bg-gradient-to-r from-[#123E78] to-[#1E5FAF] text-white border-[#123E78] shadow-lg",
    },
    {
      id: "health",
      label: "Policy Health Check",
      subtitle: "Free 20-sec Score",
      icon: Activity,
      activeClass: "bg-gradient-to-r from-[#1E5FAF] to-[#4FA9D9] text-white border-[#1E5FAF] shadow-lg",
    },
    {
      id: "wealth",
      label: "SIP & SWP Calculator",
      subtitle: "Wealth & Income",
      icon: TrendingUp,
      activeClass: "bg-gradient-to-r from-[#F57C00] to-[#FF9800] text-white border-[#F57C00] shadow-lg",
    },
  ]

  return (
    <section id="tools-hub" className="py-16 md:py-24 bg-gradient-to-b from-slate-50 via-background to-background scroll-mt-20">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-10 md:mb-12">
            <div className="inline-flex items-center gap-2 bg-[#F0F8FC] border border-[#4FA9D9]/40 text-[#1E5FAF] px-4 py-1.5 rounded-full text-xs md:text-sm font-semibold mb-4">
              <Sparkles className="w-4 h-4 text-[#F57C00]" />
              Interactive Advisory Tools — Free &amp; Instant
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight mb-4 text-balance text-[#123E78]">
              Calculate <span className="text-[#1E5FAF]">Premium</span>, Check{" "}
              <span className="text-[#F57C00]">Policy Health</span> &amp; Plan Wealth
            </h2>
            <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              No login required. Get instant numbers, spot hidden policy gaps, and book a personalized 1-on-1 call in one click.
            </p>
          </div>

          {/* Pill Tab Switcher */}
          <div className="grid sm:grid-cols-3 gap-3 md:gap-4 mb-6 md:mb-8">
            {tabs.map((t) => {
              const active = activeTab === t.id
              const Icon = t.icon
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setActiveTab(t.id)}
                  className={`flex items-center gap-3.5 p-4 rounded-2xl border-2 text-left transition-all cursor-pointer ${
                    active
                      ? t.activeClass
                      : "bg-background border-border hover:border-primary/40 hover:shadow-md"
                  }`}
                >
                  <div
                    className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${
                      active ? "bg-white/15 text-white" : "bg-primary/10 text-primary"
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-bold text-sm md:text-base">{t.label}</div>
                    <div className={`text-xs mt-0.5 ${active ? "text-white/80" : "text-muted-foreground"}`}>
                      {t.subtitle}
                    </div>
                  </div>
                </button>
              )
            })}
          </div>

          {/* Active Widget */}
          <div className="transition-all duration-300">
            {activeTab === "premium" && <PremiumCalculatorWidget />}
            {activeTab === "health" && <PolicyHealthWidget />}
            {activeTab === "wealth" && <SipSwpCalculator />}
          </div>

          {/* Quick links to full tool pages */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3 text-sm">
            <span className="text-muted-foreground">Want deeper analysis?</span>
            <Button variant="ghost" size="sm" asChild className="text-primary font-semibold">
              <Link href="/calculator">
                All Calculators <ArrowRight className="w-3.5 h-3.5 ml-1" />
              </Link>
            </Button>
            <Button variant="ghost" size="sm" asChild className="text-emerald-700 font-semibold">
              <Link href="/policy-check">
                Full Policy Audit <ArrowRight className="w-3.5 h-3.5 ml-1" />
              </Link>
            </Button>
            <Button variant="ghost" size="sm" asChild className="text-sky-700 font-semibold">
              <Link href="/compare">
                Compare 15+ Insurers <ArrowRight className="w-3.5 h-3.5 ml-1" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
