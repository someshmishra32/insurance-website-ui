import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { AllTestimonials } from "@/components/testimonials"
import { ExpertAdviceButton } from "@/components/expert-advice-button"
import { Star, Users, TrendingUp, Heart } from "lucide-react"
import Link from "next/link"

export const metadata = {
  title: "Customer Testimonials & Reviews | Life Cover Now",
  description:
    "Read real reviews from thousands of happy customers who found the right insurance with Life Cover Now. See how we've helped people save money and get better coverage.",
  keywords: "insurance testimonials, customer reviews, Life Cover Now reviews, insurance success stories",
}

export default function TestimonialsPage() {
  const stats = [
    {
      icon: Users,
      number: "1,000+",
      label: "Happy Customers",
    },
    {
      icon: Star,
      number: "4.9/5",
      label: "Average Rating",
    },
    {
      icon: TrendingUp,
      number: "₹50 Cr+",
      label: "Coverage Recommended",
    },
    {
      icon: Heart,
      number: "100%",
      label: "Satisfaction Guarantee",
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#F0F8FC] via-white to-[#FFF7EC]/40">

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-[#0B2A55] via-[#174F97] to-[#2B82C5] text-white py-14 md:py-20 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img
            src="/images/testimonials_grid.png"
            alt="Customer Testimonials Grid"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <div className="flex justify-center gap-1 mb-5">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-7 h-7 fill-[#FFB347] text-[#FFB347]" />
              ))}
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold mb-4 text-balance">
              Trusted by <span className="text-[#FFB347]">1,000+ Families</span> Across India
            </h1>
            <p className="text-base md:text-lg text-sky-100/90 leading-relaxed">
              See why families choose Life Cover Now for honest Term, Health, Motor, SIP &amp; Wealth decisions.
            </p>
          </div>
        </div>
        <div className="absolute bottom-0 inset-x-0 h-1.5 bg-gradient-to-r from-[#F57C00] via-[#FFB347] to-[#4FA9D9]" />
      </section>

      {/* Stats Section */}
      <section className="py-10 md:py-14 bg-[#F0F8FC] border-b border-[#4FA9D9]/25">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5 max-w-6xl mx-auto">
            {stats.map((stat, index) => (
              <Card key={index} className="text-center border-[#4FA9D9]/30 bg-white shadow-xs">
                <CardContent className="p-6">
                  <div className="flex justify-center mb-3">
                    <div className="p-3 bg-[#E8F4FC] rounded-xl">
                      <stat.icon className="w-6 h-6 text-[#1E5FAF]" />
                    </div>
                  </div>
                  <p className="text-2xl md:text-3xl font-extrabold text-[#123E78] mb-1">{stat.number}</p>
                  <p className="text-xs sm:text-sm font-medium text-slate-600">{stat.label}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* All Testimonials */}
      <section>
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 pt-12">
            <h2 className="text-3xl font-bold mb-4">Customer Stories</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Real people sharing their real experiences with Life Cover Now
            </p>
          </div>
        </div>
        <AllTestimonials />
      </section>

      {/* Why Choose Life Cover Now */}
      <section className="py-16 bg-[#F0F8FC] border-y border-[#4FA9D9]/25">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#123E78] mb-10 text-center">Why Families Choose Life Cover Now</h2>

            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-11 w-11 rounded-xl bg-gradient-to-br from-[#123E78] to-[#1E5FAF] text-white shadow-xs">
                      <span className="text-xl font-bold">✓</span>
                    </div>
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-2">Expert Guidance</h3>
                    <p className="text-muted-foreground">
                      Our team has deep expertise in Indian insurance. Get personalized recommendations, not generic advice.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-11 w-11 rounded-xl bg-gradient-to-br from-[#123E78] to-[#1E5FAF] text-white shadow-xs">
                      <span className="text-xl font-bold">✓</span>
                    </div>
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-2">Transparent Comparisons</h3>
                    <p className="text-muted-foreground">
                      No hidden commission rates. We compare policies side-by-side so you see real differences in coverage and cost.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-11 w-11 rounded-xl bg-gradient-to-br from-[#123E78] to-[#1E5FAF] text-white shadow-xs">
                      <span className="text-xl font-bold">✓</span>
                    </div>
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-2">Time-Saving Tools</h3>
                    <p className="text-muted-foreground">
                      Our calculators, comparison tools, and policy health checks do the heavy lifting for you.
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-11 w-11 rounded-xl bg-gradient-to-br from-[#123E78] to-[#1E5FAF] text-white shadow-xs">
                      <span className="text-xl font-bold">✓</span>
                    </div>
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-2">Educational Content</h3>
                    <p className="text-muted-foreground">
                      Detailed guides and blog articles help you understand insurance terminology and make informed decisions.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-11 w-11 rounded-xl bg-gradient-to-br from-[#123E78] to-[#1E5FAF] text-white shadow-xs">
                      <span className="text-xl font-bold">✓</span>
                    </div>
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-2">Quick Support</h3>
                    <p className="text-muted-foreground">
                      Whether via WhatsApp, phone, or email, our team responds quickly to your questions.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-11 w-11 rounded-xl bg-gradient-to-br from-[#123E78] to-[#1E5FAF] text-white shadow-xs">
                      <span className="text-xl font-bold">✓</span>
                    </div>
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-2">100% Free Service</h3>
                    <p className="text-muted-foreground">
                      All our tools and expert advice are completely free. We help you get better coverage at best rates.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto bg-gradient-to-br from-[#0B2A55] via-[#174F97] to-[#2B82C5] text-white rounded-3xl p-8 sm:p-10 text-center shadow-xl border-2 border-[#4FA9D9]/30">
            <h2 className="text-2xl sm:text-3xl font-extrabold mb-3">Join 1,000+ Happy Families</h2>
            <p className="text-base sm:text-lg mb-7 text-sky-100/90 max-w-xl mx-auto">
              Book a free Call or Face-to-Face review in Mumbai, Thane, Palghar, Navi Mumbai, or Pune — Online across India.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <ExpertAdviceButton size="lg" className="bg-gradient-to-r from-[#F57C00] to-[#FF9800] hover:from-[#E06D00] hover:to-[#F57C00] text-white font-bold">
                Get Free Consultation
              </ExpertAdviceButton>
              <Button asChild size="lg" variant="outline" className="bg-white/10 border-white/30 text-white hover:bg-white/20 hover:text-white">
                <Link href="/compare">Compare Plans</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
