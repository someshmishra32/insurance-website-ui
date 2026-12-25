import Link from "next/link"
import { ArrowUpRight, CheckCircle2, Instagram, MessageCircle, PlayCircle, Sparkles } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { SITE_CONFIG, getWhatsAppUrl } from "@/lib/site-config"

export function SocialConnectStrip() {
  return (
    <section className="py-16 md:py-20 bg-gradient-to-b from-background to-slate-50 border-t">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10">
            <Badge variant="secondary" className="mb-3 px-4 py-1 text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5 mr-1.5 inline text-primary" />
              Stay Connected Daily
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-3">
              Connect With Us on Instagram & WhatsApp Business
            </h2>
            <p className="text-muted-foreground text-base md:text-lg max-w-2xl mx-auto">
              Follow daily bite-sized tips on Instagram or message us directly on WhatsApp Business for quick quotes and policy reviews.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Instagram Card */}
            <Card className="overflow-hidden border-2 border-pink-200/80 hover:shadow-xl transition-all group">
              <div className="h-2 bg-gradient-to-r from-purple-600 via-pink-500 to-orange-400" />
              <CardContent className="p-6 md:p-8 flex flex-col justify-between h-full">
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-purple-600 via-pink-500 to-orange-400 flex items-center justify-center text-white shadow-md">
                        <Instagram className="w-6 h-6" />
                      </div>
                      <div>
                        <h3 className="font-bold text-xl">Instagram</h3>
                        <p className="text-sm text-pink-700 font-semibold">{SITE_CONFIG.instagramHandle}</p>
                      </div>
                    </div>
                    <Badge variant="outline" className="border-pink-200 text-pink-700 bg-pink-50">
                      Reels & Tips
                    </Badge>
                  </div>

                  <p className="text-sm md:text-base text-muted-foreground mb-5 leading-relaxed">
                    Quick explainers on Term vs ULIP, Health claim red flags, SIP compounding, SWP income strategies, and GST/tax updates.
                  </p>

                  <ul className="space-y-2 text-xs md:text-sm text-slate-700 mb-6">
                    <li className="flex items-center gap-2">
                      <PlayCircle className="w-4 h-4 text-pink-600 shrink-0" />
                      Short reels decoding insurance fine print
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-pink-600 shrink-0" />
                      DM anytime to request a free callback
                    </li>
                  </ul>
                </div>

                <Button
                  asChild
                  size="lg"
                  className="w-full bg-gradient-to-r from-purple-600 via-pink-500 to-orange-500 text-white hover:opacity-95 shadow-md"
                >
                  <a href={SITE_CONFIG.instagramUrl} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2">
                    Follow {SITE_CONFIG.instagramHandle}
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </Button>
              </CardContent>
            </Card>

            {/* WhatsApp Business Card */}
            <Card className="overflow-hidden border-2 border-emerald-200/80 hover:shadow-xl transition-all group">
              <div className="h-2 bg-gradient-to-r from-emerald-500 to-green-600" />
              <CardContent className="p-6 md:p-8 flex flex-col justify-between h-full">
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-2xl bg-[#25D366] flex items-center justify-center text-white shadow-md">
                        <MessageCircle className="w-6 h-6" />
                      </div>
                      <div>
                        <h3 className="font-bold text-xl">WhatsApp Business</h3>
                        <p className="text-sm text-emerald-700 font-semibold">{SITE_CONFIG.phoneDisplay}</p>
                      </div>
                    </div>
                    <Badge variant="outline" className="border-emerald-200 text-emerald-700 bg-emerald-50">
                      Fast Reply
                    </Badge>
                  </div>

                  <p className="text-sm md:text-base text-muted-foreground mb-5 leading-relaxed">
                    Share your existing policy PDF for a quick audit, request Term/Health/Motor comparisons, or schedule your SIP & wealth review directly on chat.
                  </p>

                  <ul className="space-y-2 text-xs md:text-sm text-slate-700 mb-6">
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      Direct advisor replies — not automated bots
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      Instant soft copies of comparisons & brochures
                    </li>
                  </ul>
                </div>

                <div className="grid sm:grid-cols-2 gap-3">
                  <Button
                    asChild
                    size="lg"
                    className="w-full bg-[#25D366] hover:bg-[#1ebe5a] text-white shadow-md"
                  >
                    <a
                      href={getWhatsAppUrl("Hi! I came from your website and would like quick guidance on Insurance / Investments.")}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2"
                    >
                      Start Chat
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  </Button>
                  <Button variant="outline" size="lg" asChild className="w-full bg-white">
                    <Link href="/whatsapp-us">View Hours & Info</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
