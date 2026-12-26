import Link from "next/link"
import Image from "next/image"
import { blogPosts } from "@/lib/blog-data"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { LeadCaptureForm } from "@/components/lead-capture-form"
import { ScheduleCallButton } from "@/components/schedule-call-button"
import { WhatsAppButton } from "@/components/whatsapp-button"
import { HomeToolsHub } from "@/components/home-tools-hub"
import { SolutionsShowcase } from "@/components/solutions-showcase"
import { AppointmentCtaBanner } from "@/components/appointment-cta-banner"
import { SocialConnectStrip } from "@/components/social-connect-strip"
import { PartnerLogoWall } from "@/components/partner-logo-wall"
import { CaseStudiesSection } from "@/components/case-studies-section"
import { LeadMagnetSection } from "@/components/lead-magnet-section"
import { InstagramReelsStrip } from "@/components/instagram-reels-strip"
import { SITE_CONFIG, getWhatsAppUrl } from "@/lib/site-config"
import {
  ArrowRight,
  Building,
  Calculator,
  CheckCircle2,
  FileCheck,
  HandHeart,
  HeartPulse,
  HelpCircle,
  IndianRupee,
  Landmark,
  Shield,
  Star,
  UserCheck,
} from "lucide-react"

export default function HomePage() {
  const featuredBlogs = blogPosts
    .filter((post) =>
      [
        "term-vs-whole-life-insurance",
        "top-5-things-to-check-before-buying-health-insurance",
        "how-to-file-insurance-claims-successfully",
      ].includes(post.slug)
    )
    .sort((a, b) => {
      const order = [
        "term-vs-whole-life-insurance",
        "top-5-things-to-check-before-buying-health-insurance",
        "how-to-file-insurance-claims-successfully",
      ]
      return order.indexOf(a.slug) - order.indexOf(b.slug)
    })

  return (
    <div className="min-h-screen">
      <main id="main-content">
        {/* Slim Branded GST Relief Announcement Strip */}
        <div className="bg-gradient-to-r from-[#123E78] via-[#1E5FAF] to-[#123E78] text-white">
          <div className="container mx-auto px-4 py-2">
            <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-center md:justify-between gap-2 text-xs md:text-sm">
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#FFB347] text-[#123E78] shrink-0">
                  <IndianRupee className="w-3 h-3" />
                </span>
                <span>
                  <strong className="text-[#FFB347]">GST Relief Update:</strong> 0% GST on eligible individual Term Life, Health &amp; Critical Illness Riders
                </span>
              </div>
              <Link
                href="/blog/gst-relief-insurance-2025"
                className="font-semibold text-[#FFB347] hover:text-white transition-colors inline-flex items-center gap-1"
              >
                Learn more <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>

        {/* Modern Balanced Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-br from-[#F0F8FC] via-white to-[#FFF7EC]/70 pt-10 pb-12 md:pt-14 md:pb-16 border-b border-slate-200/80">
          <div className="pointer-events-none absolute top-0 right-0 w-[460px] h-[460px] rounded-full bg-[#4FA9D9]/10 blur-3xl" />
          <div className="pointer-events-none absolute bottom-0 left-0 w-[380px] h-[380px] rounded-full bg-[#FFB347]/10 blur-3xl" />

          <div className="container mx-auto px-4 relative z-10">
            <div className="max-w-6xl mx-auto">
              <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-start">
                {/* Left: Messaging */}
                <div className="lg:col-span-6 lg:pt-4">
                  <div className="inline-flex flex-wrap items-center gap-2 bg-white border border-[#4FA9D9]/40 px-3.5 py-1.5 rounded-full text-xs font-semibold text-[#123E78] shadow-xs mb-5">
                    <span className="w-2 h-2 bg-[#F57C00] rounded-full animate-pulse" />
                    Associated with {SITE_CONFIG.partnerAffiliation} • Unbiased Advisory
                  </div>

                  <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-[#123E78] leading-[1.12] mb-5 text-balance">
                    Protect Your Family.{" "}
                    <span className="text-[#F57C00]">Grow Your Wealth.</span>{" "}
                    With Clarity.
                  </h1>

                  <p className="text-base md:text-lg text-slate-600 mb-6 leading-relaxed">
                    Compare <strong>Life, Term, Health &amp; Motor Insurance</strong> alongside{" "}
                    <strong>SIP, Mutual Funds, PMS, SWP &amp; Bonds</strong>. Run instant calculators, audit policy health, and book a free 1-on-1 call.
                  </p>

                  {/* Primary Action Buttons (Clean 2-button row) */}
                  <div className="flex flex-col sm:flex-row gap-3 mb-5">
                    <Button
                      size="lg"
                      className="min-h-[50px] px-6 text-base font-bold bg-gradient-to-r from-[#F57C00] to-[#FF9800] hover:from-[#E06D00] hover:to-[#F57C00] text-white shadow-[0_10px_24px_-8px_rgba(245,124,0,0.55)]"
                      asChild
                    >
                      <a href="#tools-hub">
                        <Calculator className="w-4 h-4 mr-2" />
                        Try Free Calculators
                      </a>
                    </Button>
                    <WhatsAppButton
                      size="lg"
                      variant="outline"
                      className="min-h-[50px] px-6 text-base bg-white border-[#4FA9D9]/60 text-[#1E5FAF] hover:bg-[#F0F8FC] font-semibold"
                      label="Chat on WhatsApp"
                    />
                  </div>

                  {/* Quick Renew / Claim Assistance pill */}
                  <div className="mb-7">
                    <a
                      href={getWhatsAppUrl("Hi! I need assistance with a policy renewal or insurance claim.")}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-[#FFB347]/60 bg-[#FFF7EC] px-3.5 py-1.5 text-xs font-semibold text-[#B85700] hover:bg-[#FFEED6] transition-colors"
                    >
                      <span className="h-2 w-2 rounded-full bg-[#F57C00]" />
                      Need Policy Renewal or Claim Assistance? Tap here →
                    </a>
                  </div>

                  {/* Compact Trust Stats */}
                  <div className="grid grid-cols-3 gap-4 rounded-2xl bg-white border border-slate-200/80 p-4 shadow-xs">
                    <div>
                      <div className="text-xl md:text-2xl font-extrabold text-[#1E5FAF]">{SITE_CONFIG.stats.families}</div>
                      <div className="text-[11px] text-slate-500 font-medium">Families Guided</div>
                    </div>
                    <div className="border-x border-slate-200/80 px-3">
                      <div className="text-xl md:text-2xl font-extrabold text-[#123E78]">{SITE_CONFIG.stats.partners}</div>
                      <div className="text-[11px] text-slate-500 font-medium">Top Partners</div>
                    </div>
                    <div className="pl-1">
                      <div className="text-xl md:text-2xl font-extrabold text-[#F57C00] flex items-center gap-1">
                        {SITE_CONFIG.stats.rating}
                        <Star className="w-4 h-4 fill-[#FFB347] text-[#F57C00]" />
                      </div>
                      <div className="text-[11px] text-slate-500 font-medium">Client Rating</div>
                    </div>
                  </div>

                  {/* Advisory Desk Intro Card (Brand-First + Cities Coverage) */}
                  <div className="mt-5 flex items-center gap-3.5 rounded-2xl bg-gradient-to-r from-[#123E78] to-[#1E5FAF] p-4 text-white shadow-md">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white p-1.5 shadow-xs">
                      <img src="/logo.png" alt="Life Cover Now" className="h-full w-full object-contain" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-bold leading-tight">
                        {SITE_CONFIG.advisoryDeskName} • <span className="text-[#FFB347]">{SITE_CONFIG.stats.experience} Exp.</span>
                      </p>
                      <p className="text-xs text-sky-100/90 mt-0.5 truncate">
                        Face-to-Face: Mumbai, Thane, Palghar, Navi Mumbai &amp; Pune • Online All India
                      </p>
                    </div>
                  </div>
                </div>

                {/* Right: Appointment Form */}
                <div className="lg:col-span-6">
                  <LeadCaptureForm compact />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Verifiable Credentials & Partner Logo Wall */}
        <PartnerLogoWall />

        {/* Interactive Tools Hub — Premium Calculator, Policy Health Check & SIP/SWP */}
        <HomeToolsHub />

        {/* Complete Insurance & Wealth Solutions Showcase */}
        <SolutionsShowcase />

        {/* Interactive Life-Stage Teaser Banner */}
        <section className="py-12 md:py-16 bg-gradient-to-r from-[#123E78] via-[#1E5FAF] to-[#3288C9] text-white">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="space-y-2.5 max-w-2xl">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-bold text-[#FFB347] border border-white/20">
                  Interactive Financial Timeline
                </span>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold leading-tight">
                  See Every Product You Need at <span className="text-[#FFB347]">Every Age</span>
                </h2>
                <p className="text-sm md:text-base text-sky-100/90 leading-relaxed">
                  From early <strong>Term &amp; Health</strong> in your 20s and <strong>Guaranteed Returns</strong> for parents, to <strong>Self-Employed big-corpus investing</strong> and <strong>SWP monthly income</strong> at retirement.
                </p>
                <div className="flex flex-wrap gap-2 pt-1 text-[11px] font-bold">
                  {["20s Early Career", "30s Family", "40s Parents", "Self-Employed", "50s Transition", "60+ SWP Income"].map((tag) => (
                    <span key={tag} className="rounded-full bg-white/10 border border-white/20 px-3 py-1">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <Button
                size="lg"
                asChild
                className="self-start lg:self-auto min-h-[52px] px-7 bg-gradient-to-r from-[#F57C00] to-[#FF9800] hover:from-[#E06D00] hover:to-[#F57C00] text-white font-bold shadow-xl shrink-0"
              >
                <Link href="/life-stages">
                  Explore Roadmap by Age <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Anonymized Client Case Studies */}
        <CaseStudiesSection />

        {/* Free Downloadable Checklists / Lead Magnets */}
        <LeadMagnetSection />

        {/* High-Converting Appointment Booking Banner */}
        <AppointmentCtaBanner />

        {/* Why Choose Independent Advice */}
        <section className="py-16 md:py-20 bg-muted/30 border-b">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="grid lg:grid-cols-2 gap-12 items-center">
                <div>
                  <Badge variant="outline" className="mb-3 bg-white">
                    Why Life Cover Now
                  </Badge>
                  <h2 className="text-3xl md:text-4xl font-bold mb-4">
                    One Trusted Partner for Protection & Wealth
                  </h2>
                  <p className="text-muted-foreground text-base md:text-lg leading-relaxed mb-8">
                    <strong>We don&apos;t push a single company&apos;s policy.</strong> Backed by {SITE_CONFIG.partnerAffiliation} access and {SITE_CONFIG.stats.experience} of industry experience, we compare options across top insurers and AMCs so your decisions fit your goals.
                  </p>

                  <div className="grid sm:grid-cols-2 gap-5">
                    {[
                      {
                        icon: UserCheck,
                        title: "Goal-First Advisory",
                        description: "Recommendations mapped to your family income, liabilities, and risk profile.",
                      },
                      {
                        icon: Building,
                        title: `${SITE_CONFIG.stats.partners} Leading Partners`,
                        description: "Access top life, health, motor insurers, mutual fund AMCs, PMS & bonds.",
                      },
                      {
                        icon: FileCheck,
                        title: "Transparent Policy Audits",
                        description: "Spot room rent caps, co-pay clauses, and hidden exclusions before buying.",
                      },
                      {
                        icon: HeartPulse,
                        title: "Dedicated Claim Support",
                        description: "Hand-holding through documentation and cashless/reimbursement claims.",
                      },
                    ].map((item, idx) => (
                      <div key={idx} className="rounded-xl bg-background border p-4 hover:shadow-md transition-shadow">
                        <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-3">
                          <item.icon className="w-5 h-5 text-primary" />
                        </div>
                        <h3 className="font-semibold text-base mb-1">{item.title}</h3>
                        <p className="text-xs md:text-sm text-muted-foreground leading-relaxed">{item.description}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="relative rounded-2xl overflow-hidden shadow-xl border">
                    <img
                      src="/images/community_trust.png"
                      alt="Families protected with Life Cover Now"
                      className="w-full h-auto"
                    />
                  </div>
                  <div className="grid grid-cols-3 gap-3 text-center">
                    <div className="rounded-xl bg-background border p-3">
                      <p className="text-lg font-extrabold text-primary">{SITE_CONFIG.stats.claimSupport}</p>
                      <p className="text-[11px] text-muted-foreground">Claim Assistance</p>
                    </div>
                    <div className="rounded-xl bg-background border p-3">
                      <p className="text-lg font-extrabold text-emerald-700">{SITE_CONFIG.stats.experience}</p>
                      <p className="text-[11px] text-muted-foreground">Experience</p>
                    </div>
                    <div className="rounded-xl bg-background border p-3">
                      <p className="text-lg font-extrabold text-slate-900">10+</p>
                      <p className="text-[11px] text-muted-foreground">Core Solutions</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Mission 2047 Awareness Section (Compact Branded Card) */}
        <section className="py-12 md:py-16 bg-[#F0F8FC]/60 border-y border-[#4FA9D9]/20">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto rounded-3xl border border-[#4FA9D9]/30 bg-white p-6 md:p-8 shadow-sm">
              <div className="grid lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-7 space-y-4">
                  <div className="inline-flex items-center gap-2 bg-[#E8F4FC] text-[#1E5FAF] px-3.5 py-1 rounded-full text-xs font-semibold">
                    <Landmark className="w-3.5 h-3.5" />
                    Public Awareness • Mission 2047
                  </div>
                  <h2 className="text-2xl md:text-3xl font-extrabold text-[#123E78]">
                    Insurance for All Indians by 2047
                  </h2>
                  <p className="text-slate-600 text-sm md:text-base leading-relaxed">
                    India&apos;s IRDAI-led mission expands affordable life, health, and property protection through the Bima Trinity:
                  </p>
                  <div className="grid sm:grid-cols-3 gap-3 pt-1">
                    {[
                      { icon: Shield, title: "Bima Sugam", desc: "Unified digital platform" },
                      { icon: IndianRupee, title: "Bima Vistar", desc: "Affordable bundled cover" },
                      { icon: HandHeart, title: "Bima Vahaks", desc: "Grassroots outreach" },
                    ].map((card) => (
                      <div key={card.title} className="rounded-xl border border-slate-200 bg-[#F8FBFE] p-3">
                        <card.icon className="w-4 h-4 text-[#F57C00] mb-1.5" />
                        <p className="font-bold text-xs text-[#123E78]">{card.title}</p>
                        <p className="text-[11px] text-slate-500 mt-0.5">{card.desc}</p>
                      </div>
                    ))}
                  </div>
                  <Button variant="outline" size="sm" asChild className="bg-white border-[#4FA9D9]/50 text-[#1E5FAF] hover:bg-[#F0F8FC]">
                    <Link href="/blog/mission-2047-insurance-for-all">
                      Learn how this helps you <ArrowRight className="w-4 h-4 ml-1.5" />
                    </Link>
                  </Button>
                </div>
                <div className="lg:col-span-5">
                  <Link href="/blog/mission-2047-insurance-for-all" className="block group">
                    <div className="overflow-hidden rounded-2xl shadow-md border border-slate-200">
                      <img
                        src="/images/mission2047insurance-20forall.png"
                        alt="Mission 2047 - Insurance for All"
                        className="w-full h-auto group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Instagram Reels Educational Strip */}
        <InstagramReelsStrip />

        {/* Instagram & WhatsApp Business Showcase */}
        <SocialConnectStrip />

        {/* Featured Blog Guides */}
        <section className="py-14 md:py-18 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="flex items-end justify-between mb-10 gap-4">
                <div>
                  <h2 className="text-3xl md:text-4xl font-extrabold text-[#123E78] mb-2">Guides, Comparisons &amp; Buying Tips</h2>
                  <p className="text-muted-foreground">Simple, jargon-free articles to help you make smarter money decisions.</p>
                </div>
                <Button variant="outline" asChild className="hidden md:flex bg-transparent border-[#4FA9D9]/50 text-[#1E5FAF] hover:bg-[#F0F8FC] shrink-0">
                  <Link href="/blog">View All Articles</Link>
                </Button>
              </div>
              <div className="grid md:grid-cols-3 gap-6">
                {featuredBlogs.map((post, index) => (
                  <Card key={index} className="hover:shadow-lg transition-shadow overflow-hidden group flex flex-col">
                    <div className="relative w-full h-48 overflow-hidden">
                      <Image
                        src={post.image || "/placeholder.svg"}
                        alt={post.title}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <CardContent className="p-6 flex flex-col flex-1">
                      <div className="flex items-center gap-2 text-xs text-muted-foreground mb-3">
                        <span className="px-2.5 py-1 bg-primary/10 text-primary rounded-full font-medium">
                          {post.category}
                        </span>
                        <span>•</span>
                        <span>{post.readTime}</span>
                      </div>
                      <h3 className="font-semibold text-lg mb-2 line-clamp-2">{post.title}</h3>
                      <p className="text-sm text-muted-foreground mb-4 line-clamp-3 leading-relaxed flex-1">
                        {post.excerpt}
                      </p>
                      <Button variant="link" className="px-0 self-start" asChild>
                        <Link href={`/blog/${post.slug}`}>Read more →</Link>
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
              <div className="mt-8 text-center md:hidden">
                <Button variant="outline" asChild>
                  <Link href="/blog">View All Articles</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-14 md:py-18 bg-[#F0F8FC]/60 border-t">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-10">
                <h2 className="text-3xl md:text-4xl font-extrabold text-[#123E78] mb-3">
                  Trusted by <span className="text-[#F57C00]">{SITE_CONFIG.stats.families}</span> Families
                </h2>
                <p className="text-base md:text-lg text-muted-foreground">
                  Real experiences from clients who protected their families and organized their investments with us.
                </p>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[
                  {
                    initials: "RK",
                    name: "Rahul Kumar",
                    role: "Software Engineer, Bangalore",
                    quote:
                      "Life Cover Now helped me choose the right term plan. Everything was explained clearly and I got 50% more cover at the same budget.",
                  },
                  {
                    initials: "PS",
                    name: "Priya Sharma",
                    role: "Teacher, Mumbai",
                    quote:
                      "The health policy audit opened my eyes to room rent caps and co-pay clauses. My family now has cleaner, stronger medical coverage.",
                  },
                  {
                    initials: "RG",
                    name: "Ramesh Gupta",
                    role: "Retired, Delhi",
                    quote:
                      "From senior citizen health insurance to planning an SWP for steady monthly income, the guidance has been patient and transparent.",
                  },
                  {
                    initials: "AP",
                    name: "Anita Patel",
                    role: "Homemaker, Ahmedabad",
                    quote:
                      "Their claim assistance was invaluable when my father was hospitalized. They walked us through every step smoothly.",
                  },
                  {
                    initials: "VR",
                    name: "Vikram Reddy",
                    role: "Business Owner, Hyderabad",
                    quote:
                      "Comparing family floater vs individual health plans saved us ₹15,000 a year while also streamlining our monthly SIPs.",
                  },
                  {
                    initials: "SN",
                    name: "Sunita Nair",
                    role: "Doctor, Chennai",
                    quote:
                      "Honest, zero-pressure advice on both critical illness riders and diversified mutual funds. Strongly recommended!",
                  },
                ].map((t) => (
                  <Card key={t.name} className="bg-background">
                    <CardContent className="p-6 flex flex-col h-full">
                      <div className="flex items-center gap-0.5 mb-3">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                        ))}
                      </div>
                      <p className="text-sm text-muted-foreground leading-relaxed mb-5 flex-1">
                        &ldquo;{t.quote}&rdquo;
                      </p>
                      <div className="flex items-center gap-3 pt-3 border-t">
                        <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center shrink-0">
                          <span className="text-primary text-sm font-bold">{t.initials}</span>
                        </div>
                        <div>
                          <p className="font-semibold text-sm">{t.name}</p>
                          <p className="text-xs text-muted-foreground">{t.role}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-16 md:py-20 bg-background">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-10">
                <div className="inline-flex items-center gap-2 mb-3">
                  <HelpCircle className="w-7 h-7 text-primary" />
                  <h2 className="text-3xl md:text-4xl font-bold">Frequently Asked Questions</h2>
                </div>
                <p className="text-muted-foreground">
                  Quick answers about insurance, policy health audits, investments & booking an appointment.
                </p>
              </div>

              <Accordion type="single" collapsible className="space-y-3">
                <AccordionItem value="faq-1" className="border rounded-xl px-5">
                  <AccordionTrigger className="text-left font-semibold">
                    What is the difference between term insurance and whole life insurance?
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground leading-relaxed">
                    Term insurance provides pure protection for a fixed period (10–40 years) at low premiums. Whole life or endowment plans mix insurance with savings and cost significantly more. For most families, pairing a pure term plan with separate SIP/mutual fund investments works best.
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="faq-2" className="border rounded-xl px-5">
                  <AccordionTrigger className="text-left font-semibold">
                    What does your free Policy Health Check inspect?
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground leading-relaxed">
                    We audit sum insured adequacy, room rent limits, co-pay clauses, restoration benefits, pre-existing disease waiting periods, sub-limits, and outdated policy wording — so you don&apos;t face surprises at claim time.
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="faq-3" className="border rounded-xl px-5">
                  <AccordionTrigger className="text-left font-semibold">
                    Do you help with SIP, Mutual Funds, PMS, SWP & Bonds too?
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground leading-relaxed">
                    Yes! Associated with {SITE_CONFIG.partnerAffiliation}, we assist with goal-based SIP planning, diversified Mutual Funds, PMS mandates, SWP monthly income strategies, Bonds/Fixed Income, and holistic wealth reviews alongside Life, Term, Health & Motor insurance.
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="faq-4" className="border rounded-xl px-5">
                  <AccordionTrigger className="text-left font-semibold">
                    How do I book an appointment or get a quick quote?
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground leading-relaxed">
                    Use any &ldquo;Book Appointment&rdquo; button to pick your preferred time slot, send your calculator estimate directly on WhatsApp Business ({SITE_CONFIG.phoneDisplay}), or message us on Instagram ({SITE_CONFIG.instagramHandle}).
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="faq-5" className="border rounded-xl px-5">
                  <AccordionTrigger className="text-left font-semibold">
                    Is the first consultation really free?
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground leading-relaxed">
                    Yes — your initial discovery call, calculator walkthrough, and policy health check are completely free with zero obligation.
                  </AccordionContent>
                </AccordionItem>
              </Accordion>

              <div className="mt-12 text-center p-8 bg-gradient-to-br from-[#F0F8FC] to-[#FFF7EC] rounded-2xl border border-[#4FA9D9]/30">
                <h3 className="text-xl font-bold text-[#123E78] mb-2">Still Have Questions?</h3>
                <p className="text-slate-600 mb-6">
                  Talk directly to an advisor on WhatsApp Business or schedule a callback at your convenience.
                </p>
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <ScheduleCallButton
                    size="lg"
                    label="Book Free Appointment"
                    className="bg-gradient-to-r from-[#F57C00] to-[#FF9800] hover:from-[#E06D00] hover:to-[#F57C00] text-white font-bold"
                  />
                  <WhatsAppButton size="lg" variant="outline" className="bg-white border-[#4FA9D9]/50 text-[#1E5FAF] hover:bg-[#F0F8FC]" label="Chat on WhatsApp" />
                </div>
                <div className="mt-4 flex flex-wrap justify-center gap-4 text-xs text-slate-600">
                  <span className="inline-flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#1E5FAF]" /> Zero Spam
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#F57C00]" /> Honest Comparison
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}
