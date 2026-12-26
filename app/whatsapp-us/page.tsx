import { WhatsAppButton } from "@/components/whatsapp-button"
import { ScheduleCallButton } from "@/components/schedule-call-button"
import { ArrowUpRight, Clock, HeartPulse, Instagram, MessageCircle, ShieldCheck } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { SITE_CONFIG, getWhatsAppUrl } from "@/lib/site-config"

export const metadata = {
  title: "WhatsApp Business & Instagram | Life Cover Now",
  description:
    "Connect with Life Cover Now on WhatsApp Business or Instagram for Term, Health, Motor insurance quotes, Policy Health Audits, SIP, Mutual Funds, PMS, SWP & Bonds.",
}

export default function WhatsAppUsPage() {
  const quickTopics = [
    {
      label: "Term / Life Insurance Quote",
      message: "Hi! I want a Term / Life Insurance quote and comparison.",
    },
    {
      label: "Health Policy Health Check",
      message: "Hi! I'd like to share my existing Health Insurance policy PDF for a free audit.",
    },
    {
      label: "Motor Renewal (Car / Bike)",
      message: "Hi! I need a Motor Insurance quote / renewal check.",
    },
    {
      label: "SIP / Mutual Funds / Wealth",
      message: "Hi! I want guidance on SIP, Mutual Funds, PMS, SWP, or Bonds.",
    },
  ]

  const benefits = [
    {
      icon: <MessageCircle className="w-6 h-6 text-emerald-600" />,
      title: "Instant Human Response",
      description: "Chat directly with certified advisors — not scripted bots.",
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-primary" />,
      title: "Safe & Private",
      description: "End-to-end encrypted WhatsApp chat for sharing policy documents securely.",
    },
    {
      icon: <HeartPulse className="w-6 h-6 text-rose-600" />,
      title: "Protection + Wealth",
      description: "One place for Insurance audits, renewals, SIPs, SWP & Bonds.",
    },
  ]

  return (
    <div className="min-h-screen bg-muted/30">
      <main className="container mx-auto px-4 py-12 md:py-20" id="main-content">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
              Connect on WhatsApp Business & Instagram
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Pick a topic to start chatting immediately, or follow our Instagram for daily insurance & wealth tips.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            <Card className="md:col-span-2 border-emerald-200 shadow-lg bg-background overflow-hidden">
              <div className="h-2 bg-gradient-to-r from-emerald-500 to-green-600" />
              <CardContent className="p-8 md:p-10 text-center flex flex-col items-center">
                <div className="w-18 h-18 bg-emerald-100 rounded-full flex items-center justify-center mb-5 p-4">
                  <MessageCircle className="w-9 h-9 text-emerald-600" />
                </div>
                <h2 className="text-2xl font-bold mb-3">Start a WhatsApp Business Chat</h2>
                <p className="text-muted-foreground mb-6 max-w-lg">
                  Get quotes, request a free policy health check, or book your investment review directly on WhatsApp.
                </p>
                <div className="flex flex-wrap justify-center gap-3 mb-6">
                  <WhatsAppButton
                    variant="default"
                    size="lg"
                    className="bg-[#25D366] hover:bg-[#1ebe5a] text-white"
                    label="Chat on WhatsApp Business"
                  />
                  <ScheduleCallButton variant="outline" size="lg" label="Book Appointment" />
                </div>
                <p className="text-sm text-muted-foreground">
                  Official Number: <span className="font-semibold text-foreground">{SITE_CONFIG.phoneDisplay}</span>
                </p>
                <p className="mt-2 text-xs text-[#1E5FAF] font-semibold">
                  Face-to-Face: {SITE_CONFIG.inPersonCities.join(", ")} • Online &amp; Phone: All India
                </p>

                {/* Quick Topics */}
                <div className="w-full mt-8 pt-6 border-t">
                  <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-3">
                    Quick Start Topics
                  </p>
                  <div className="grid sm:grid-cols-2 gap-2.5 text-left">
                    {quickTopics.map((topic) => (
                      <a
                        key={topic.label}
                        href={getWhatsAppUrl(topic.message)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between gap-2 px-4 py-3 rounded-xl border hover:border-emerald-400 hover:bg-emerald-50 text-sm font-medium transition-colors"
                      >
                        <span>{topic.label}</span>
                        <ArrowUpRight className="w-4 h-4 text-emerald-600 shrink-0" />
                      </a>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="space-y-6">
              <Card className="shadow-md">
                <CardContent className="p-6">
                  <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                    <Clock className="w-5 h-5 text-primary" />
                    Advisory Hours
                  </h3>
                  <div className="space-y-3">
                    {SITE_CONFIG.officeHours.map((item) => (
                      <div key={item.days} className="flex flex-col border-b border-muted last:border-0 pb-2.5 last:pb-0">
                        <span className="text-sm font-medium">{item.days}</span>
                        <span className="text-sm text-muted-foreground">{item.time}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="shadow-md border-pink-200 overflow-hidden">
                <div className="h-1.5 bg-gradient-to-r from-purple-600 via-pink-500 to-orange-400" />
                <CardContent className="p-6 text-center">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-purple-600 via-pink-500 to-orange-400 text-white flex items-center justify-center mx-auto mb-3 shadow-sm">
                    <Instagram className="w-6 h-6" />
                  </div>
                  <h3 className="font-bold text-lg mb-1">Follow on Instagram</h3>
                  <p className="text-sm font-semibold text-pink-700 mb-2">{SITE_CONFIG.instagramHandle}</p>
                  <p className="text-xs text-muted-foreground mb-4">
                    Daily reels on Term, Health, Motor, SIP & Wealth tips.
                  </p>
                  <Button
                    asChild
                    className="w-full bg-gradient-to-r from-purple-600 via-pink-500 to-orange-500 text-white hover:opacity-95"
                  >
                    <a href={SITE_CONFIG.instagramUrl} target="_blank" rel="noopener noreferrer">
                      Open Instagram <ArrowUpRight className="w-4 h-4 ml-1" />
                    </a>
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {benefits.map((benefit) => (
              <div key={benefit.title} className="flex flex-col items-center text-center p-6 rounded-xl bg-background border shadow-sm">
                <div className="mb-3 p-3 bg-muted rounded-full">{benefit.icon}</div>
                <h3 className="font-bold mb-1.5">{benefit.title}</h3>
                <p className="text-sm text-muted-foreground">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}
