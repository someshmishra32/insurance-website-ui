import { CalendarCheck, CheckCircle2, ClipboardCheck, PhoneCall, ShieldCheck } from "lucide-react"
import { ScheduleCallButton } from "@/components/schedule-call-button"
import { WhatsAppButton } from "@/components/whatsapp-button"
import { SITE_CONFIG } from "@/lib/site-config"

export function AppointmentCtaBanner() {
  const steps = [
    {
      step: "01",
      icon: ClipboardCheck,
      title: "Share Your Goal",
      description: "Pick Insurance, Policy Audit, SIP, Mutual Funds, PMS, SWP, or Bonds — or attach your calculator estimate.",
    },
    {
      step: "02",
      icon: CalendarCheck,
      title: "Pick a Convenient Slot",
      description: "Book a 15–30 min phone/video consultation or connect instantly on WhatsApp Business.",
    },
    {
      step: "03",
      icon: PhoneCall,
      title: "Get Your Clear Action Plan",
      description: "Receive honest comparisons, policy gap fixes, and a goal-based wealth roadmap — zero sales pressure.",
    },
  ]

  return (
    <section className="py-16 md:py-22 bg-gradient-to-br from-[#0F3566] via-[#1E5FAF] to-[#3288C9] text-white relative overflow-hidden">
      {/* Subtle brand glow shapes */}
      <div className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#FFB347]/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -left-24 w-96 h-96 rounded-full bg-[#4FA9D9]/25 blur-3xl" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/15 px-4 py-1.5 rounded-full text-xs md:text-sm font-medium text-sky-200 mb-5">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              Free 1-on-1 Advisory • {SITE_CONFIG.stats.families} Families Guided
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight mb-4 text-balance">
              Book Your Free Insurance & Wealth Appointment
            </h2>
            <p className="text-base md:text-lg text-blue-100/90 leading-relaxed">
              Sit down with {SITE_CONFIG.advisorName} (associated with {SITE_CONFIG.partnerAffiliation}) for an unbiased review of your policies and investments.
            </p>
          </div>

          {/* 3-Step Flow */}
          <div className="grid md:grid-cols-3 gap-5 md:gap-6 mb-10">
            {steps.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl bg-white/10 border border-white/15 backdrop-blur-sm p-6 hover:bg-white/15 transition-colors"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="w-11 h-11 rounded-xl bg-sky-400/20 text-sky-200 flex items-center justify-center">
                    <item.icon className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-extrabold tracking-widest text-sky-300/80">STEP {item.step}</span>
                </div>
                <h3 className="font-bold text-lg mb-2">{item.title}</h3>
                <p className="text-sm text-blue-100/85 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>

          {/* Primary Actions */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <ScheduleCallButton
              size="lg"
              variant="secondary"
              className="min-h-[52px] px-8 text-base font-bold text-white bg-gradient-to-r from-[#F57C00] to-[#FF9800] hover:from-[#E06D00] hover:to-[#F57C00] shadow-xl w-full sm:w-auto"
              label="Book Free Appointment Now"
            />
            <WhatsAppButton
              size="lg"
              variant="secondary"
              className="min-h-[52px] px-8 text-base font-bold bg-[#25D366] text-white hover:bg-[#1ebe5a] shadow-xl w-full sm:w-auto"
              label="Book via WhatsApp Business"
              message="Hi! I would like to book a 1-on-1 appointment for Insurance / Wealth Planning."
            />
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-blue-200/90">
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              100% Free First Consultation
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              No Spam, No Pushy Calls
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              Mon–Sat Support ({SITE_CONFIG.phoneDisplay})
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
