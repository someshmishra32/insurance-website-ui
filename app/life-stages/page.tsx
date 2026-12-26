import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, MapPin, PhoneCall, ShieldCheck, Sparkles, Video } from "lucide-react"
import { LifeStagesRoadmap } from "@/components/life-stages-roadmap"
import { AppointmentCtaBanner } from "@/components/appointment-cta-banner"
import { Button } from "@/components/ui/button"
import { SITE_CONFIG } from "@/lib/site-config"

export const metadata: Metadata = {
  title: "Financial Roadmap by Age & Life Stage | Protection to Retirement",
  description:
    "Discover every insurance and investment product you need in your 20s, 30s, 40s, Self-Employed journey, 50s & Retirement (60+). Term, Health, Guaranteed Returns, SIP, PMS, SWP & Bonds.",
}

export default function LifeStagesPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#F0F8FC] via-white to-[#FFF7EC]/50">
      <main id="main-content">
        {/* Hero */}
        <section className="pt-12 pb-10 md:pt-16 md:pb-12 border-b border-slate-200/70">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto text-center">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#4FA9D9]/40 bg-white px-4 py-1.5 text-xs md:text-sm font-semibold text-[#123E78] shadow-xs mb-5">
                <Sparkles className="h-4 w-4 text-[#F57C00]" />
                Interactive Guide • Protection + Wealth at Every Age
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[3.2rem] font-extrabold tracking-tight text-[#123E78] leading-[1.12] mb-4 max-w-4xl mx-auto text-balance">
                Which Insurance &amp; Investment Do You Need at{" "}
                <span className="text-[#F57C00]">Your Age?</span>
              </h1>

              <p className="text-base md:text-lg text-slate-600 max-w-3xl mx-auto leading-relaxed mb-6">
                Tap your current life stage below — from locking early <strong>Term &amp; Health</strong> in your 20s to{" "}
                <strong>Guaranteed Returns</strong> for parents, <strong>Big-Corpus Investing</strong> for Self-Employed professionals, and{" "}
                <strong>SWP Monthly Income</strong> at retirement.
              </p>

              {/* Meeting Availability Strip */}
              <div className="inline-flex flex-wrap items-center justify-center gap-x-5 gap-y-2 rounded-2xl border border-[#4FA9D9]/30 bg-white px-5 py-2.5 text-xs font-semibold text-[#123E78] shadow-xs">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-4 w-4 text-[#F57C00]" />
                  Face-to-Face: <strong>{SITE_CONFIG.inPersonCities.join(", ")}</strong>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Video className="h-4 w-4 text-[#1E5FAF]" />
                  Online Video: All India
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <PhoneCall className="h-4 w-4 text-[#4FA9D9]" />
                  Phone Call: Pan-India
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Interactive Roadmap */}
        <section className="py-10 md:py-14">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <LifeStagesRoadmap />

              {/* Quick cross-links */}
              <div className="mt-10 rounded-2xl border border-[#4FA9D9]/30 bg-[#F0F8FC] p-6 flex flex-col md:flex-row items-center justify-between gap-4">
                <div className="flex items-start gap-3">
                  <ShieldCheck className="h-6 w-6 text-[#1E5FAF] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-[#123E78]">Have questions about a specific stage or product?</p>
                    <p className="text-xs sm:text-sm text-slate-600">
                      Ask our upgraded AI Assistant instantly or browse our 9-category FAQ hub.
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2.5 shrink-0">
                  <Button asChild variant="outline" className="bg-white border-[#4FA9D9]/50 text-[#1E5FAF]">
                    <Link href="/ai-assistant">
                      Ask AI Assistant <ArrowRight className="h-4 w-4 ml-1" />
                    </Link>
                  </Button>
                  <Button asChild variant="outline" className="bg-white border-[#FFB347]/60 text-[#C2410C]">
                    <Link href="/faq">Browse Full FAQ</Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>

        <AppointmentCtaBanner />
      </main>
    </div>
  )
}
