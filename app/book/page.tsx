import type { Metadata } from "next"
import Link from "next/link"
import {
  ArrowLeft,
  CalendarCheck,
  CheckCircle2,
  Clock,
  Instagram,
  MessageCircle,
  Phone,
  ShieldCheck,
  Star,
} from "lucide-react"
import { LeadCaptureForm } from "@/components/lead-capture-form"
import { SITE_CONFIG, getWhatsAppUrl } from "@/lib/site-config"

export const metadata: Metadata = {
  title: "Book Free Consultation | Customer Details Form",
  description:
    "Submit your details to book a free 1-on-1 Insurance & Wealth consultation with Life Cover Now. Term, Life, Health, Motor, SIP, Mutual Funds, PMS, SWP & Bonds.",
}

export default function BookAppointmentPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F0F8FC] via-white to-[#FFF7EC]">
      <main id="main-content" className="container mx-auto px-4 py-10 md:py-16">
        <div className="mx-auto max-w-6xl">
          {/* Back link */}
          <Link
            href="/"
            className="mb-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#1E5FAF] hover:text-[#F57C00] transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>

          <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left: Life Cover Now Branded Trust Panel */}
            <div className="lg:col-span-5 relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#123E78] via-[#1E5FAF] to-[#3288C9] p-7 md:p-9 text-white shadow-[0_24px_60px_-20px_rgba(30,95,175,0.45)]">
              <div className="pointer-events-none absolute -top-20 -right-20 h-60 w-60 rounded-full bg-[#FFB347]/20 blur-3xl" />
              <div className="pointer-events-none absolute -bottom-24 -left-16 h-60 w-60 rounded-full bg-[#4FA9D9]/25 blur-3xl" />

              <div className="relative z-10 space-y-6">
                {/* Brand Lockup */}
                <div className="inline-flex items-center gap-3 rounded-2xl bg-white/10 px-4 py-2.5 backdrop-blur-sm border border-white/15">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white p-1 shadow-sm">
                    <img src="/logo.png" alt="Life Cover Now Logo" className="h-full w-full object-contain" />
                  </div>
                  <div className="leading-tight">
                    <p className="text-lg font-extrabold tracking-tight">
                      Life Cover <span className="text-[#FFB347]">Now</span>
                    </p>
                    <p className="text-[11px] text-sky-100/90">Insurance & Wealth Advisory</p>
                  </div>
                </div>

                <div>
                  <h1 className="text-3xl md:text-4xl font-extrabold leading-tight mb-3 text-balance">
                    Let&apos;s Build Your <span className="text-[#FFB347]">Protection & Wealth</span> Plan
                  </h1>
                  <p className="text-sm md:text-base text-sky-100/90 leading-relaxed">
                    Share your details and pick a time slot. Get unbiased comparisons on Life, Term, Health & Motor insurance plus SIP, Mutual Funds, PMS, SWP & Bonds.
                  </p>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-3 rounded-2xl bg-white/10 p-4 border border-white/15 backdrop-blur-sm">
                  <div>
                    <p className="text-xl font-extrabold text-[#FFB347]">{SITE_CONFIG.stats.families}</p>
                    <p className="text-[11px] text-sky-100/85">Families</p>
                  </div>
                  <div className="border-x border-white/15 px-3">
                    <p className="text-xl font-extrabold text-white">{SITE_CONFIG.stats.partners}</p>
                    <p className="text-[11px] text-sky-100/85">Partners</p>
                  </div>
                  <div className="pl-1">
                    <p className="text-xl font-extrabold text-white flex items-center gap-1">
                      {SITE_CONFIG.stats.rating}
                      <Star className="h-3.5 w-3.5 fill-[#FFB347] text-[#FFB347]" />
                    </p>
                    <p className="text-[11px] text-sky-100/85">Rating</p>
                  </div>
                </div>

                {/* What happens next */}
                <div className="space-y-3">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#FFB347]">
                    What Happens After You Submit
                  </p>
                  {[
                    { icon: CalendarCheck, text: "We confirm your preferred call or WhatsApp slot." },
                    { icon: ShieldCheck, text: "Free review of existing policies & coverage gaps." },
                    { icon: CheckCircle2, text: "Clear, zero-pressure plan tailored to your goals." },
                  ].map((item) => (
                    <div key={item.text} className="flex items-start gap-3 text-sm text-sky-50">
                      <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#FFB347]/20 text-[#FFB347]">
                        <item.icon className="h-4 w-4" />
                      </div>
                      <span className="pt-0.5 leading-snug">{item.text}</span>
                    </div>
                  ))}
                </div>

                {/* Advisory Desk Strip */}
                <div className="flex items-center gap-3.5 rounded-2xl bg-white/10 p-4 border border-white/15">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white p-1.5 border-2 border-[#FFB347]">
                    <img src="/logo.png" alt={SITE_CONFIG.name} className="h-full w-full object-contain" />
                  </div>
                  <div>
                    <p className="font-bold text-sm">{SITE_CONFIG.advisoryDeskName}</p>
                    <p className="text-xs text-sky-100/85">
                      {SITE_CONFIG.partnerAffiliation} Associate • {SITE_CONFIG.stats.experience} Exp.
                    </p>
                  </div>
                </div>

                {/* Meeting Cities Strip */}
                <div className="rounded-2xl bg-white/10 p-4 border border-white/15 space-y-2">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#FFB347]">
                    Face-to-Face Meetings Available In
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {SITE_CONFIG.inPersonCities.map((c) => (
                      <span key={c} className="rounded-full bg-white/15 border border-white/20 px-2.5 py-0.5 text-[11px] font-semibold">
                        {c}
                      </span>
                    ))}
                  </div>
                  <p className="text-[11px] text-sky-100/85 pt-0.5">
                    + Online Video Call &amp; Phone Call across <strong>All Cities in India</strong>
                  </p>
                </div>

                {/* Direct Contact */}
                <div className="space-y-2 pt-3 border-t border-white/15 text-xs text-sky-100/90">
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-[#FFB347]" />
                    <span>Mon–Fri: 9 AM – 7 PM • Sat: 10 AM – 4 PM</span>
                  </div>
                  <div className="flex flex-wrap gap-2.5 pt-2">
                    <a
                      href={getWhatsAppUrl("Hi! I'm on the booking page and would like to speak with an advisor.")}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl bg-[#25D366] px-3.5 py-2 text-xs font-bold text-white hover:bg-[#1ebe5a] transition-colors shadow-sm"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      WhatsApp Business
                    </a>
                    <a
                      href={SITE_CONFIG.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl bg-white/15 px-3.5 py-2 text-xs font-bold text-white hover:bg-white/25 transition-colors border border-white/20"
                    >
                      <Instagram className="h-3.5 w-3.5 text-[#FFB347]" />
                      {SITE_CONFIG.instagramHandle}
                    </a>
                    <a
                      href={`tel:${SITE_CONFIG.phoneDisplay.replace(/\s+/g, "")}`}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-white/15 px-3.5 py-2 text-xs font-bold text-white hover:bg-white/25 transition-colors border border-white/20"
                    >
                      <Phone className="h-3.5 w-3.5 text-[#FFB347]" />
                      {SITE_CONFIG.phoneDisplay}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Modern Branded Customer Details Form */}
            <div className="lg:col-span-7">
              <LeadCaptureForm />
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
