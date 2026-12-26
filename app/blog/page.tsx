"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { ArrowRight, BookOpen, CheckCircle2, Search, Sparkles, X } from "lucide-react"
import { blogPosts } from "@/lib/blog-data"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { LeadCaptureForm } from "@/components/lead-capture-form"
import { ScheduleCallButton } from "@/components/schedule-call-button"
import { WhatsAppButton } from "@/components/whatsapp-button"

const CATEGORIES = [
  "All",
  "Term Insurance",
  "Health Insurance",
  "Family Floater",
  "Claim Process",
  "Senior Citizens",
  "Motor Insurance",
  "Wealth & SIP",
  "SWP & Retirement",
  "PMS & HNI Wealth",
  "Government Initiatives",
]

export default function BlogPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("All")

  const filteredPosts = blogPosts.filter((post) => {
    const q = searchQuery.trim().toLowerCase()
    const matchesSearch =
      !q ||
      post.title.toLowerCase().includes(q) ||
      post.excerpt.toLowerCase().includes(q) ||
      post.category.toLowerCase().includes(q) ||
      post.takeaways.some((t) => t.toLowerCase().includes(q))

    const matchesCategory = selectedCategory === "All" || post.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  const clearFilters = () => {
    setSearchQuery("")
    setSelectedCategory("All")
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#F0F8FC] via-white to-[#FFF7EC]/40">
      {/* Modern Brand Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#123E78] via-[#1E5FAF] to-[#3288C9] text-white py-14 md:py-20">
        <div className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-[#FFB347]/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-16 h-80 w-80 rounded-full bg-[#4FA9D9]/25 blur-3xl" />

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="mb-4 bg-white/15 text-white border border-white/25 hover:bg-white/20 px-4 py-1.5">
              <BookOpen className="w-3.5 h-3.5 mr-1.5 text-[#FFB347]" />
              {blogPosts.length} Plain-English Guides • Insurance &amp; Wealth
            </Badge>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight mb-4 text-balance leading-tight">
              Guides, Comparisons &amp; <span className="text-[#FFB347]">Smart Money Insights</span>
            </h1>
            <p className="text-base md:text-lg text-sky-100/90 mb-7 max-w-2xl mx-auto leading-relaxed">
              Clear, jargon-free articles on Term, Health, Motor, Guaranteed Returns, SIP, Mutual Funds, PMS, SWP &amp; Bonds — built for Indian families.
            </p>

            {/* Search Input */}
            <div className="relative max-w-xl mx-auto">
              <Search className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-[#1E5FAF]/70" />
              <Input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search articles: SIP, SWP, room rent, motor, PMS..."
                className="h-12 pl-12 pr-10 rounded-2xl bg-white text-slate-900 border-0 shadow-xl placeholder:text-slate-400"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search"
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 rounded-full p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Filter Bar + Full-Width Symmetric Blog Grid (No Right Sidebar!) */}
      <section className="py-10 md:py-14">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            {/* Category Pills */}
            <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
              {CATEGORIES.map((category) => {
                const active = selectedCategory === category
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-all cursor-pointer ${
                      active
                        ? "bg-[#F57C00] text-white shadow-sm"
                        : "bg-white border border-slate-200 text-slate-700 hover:border-[#4FA9D9] hover:text-[#1E5FAF]"
                    }`}
                  >
                    {category}
                  </button>
                )
              })}
            </div>

            {/* Count row */}
            <div className="flex flex-wrap items-center justify-between gap-2 mb-6 text-xs sm:text-sm text-slate-600">
              <span>
                Showing <strong className="text-[#123E78]">{filteredPosts.length}</strong>{" "}
                {filteredPosts.length === 1 ? "article" : "articles"}
                {selectedCategory !== "All" ? ` in ${selectedCategory}` : ""}
              </span>
              {(searchQuery || selectedCategory !== "All") && (
                <button
                  type="button"
                  onClick={clearFilters}
                  className="font-semibold text-[#F57C00] hover:underline cursor-pointer"
                >
                  Reset filters
                </button>
              )}
            </div>

            {filteredPosts.length === 0 ? (
              <Card className="p-10 text-center border-2 border-dashed border-[#4FA9D9]/40 bg-white">
                <p className="text-lg font-bold text-[#123E78] mb-2">No articles match your search</p>
                <p className="text-sm text-slate-600 mb-5">Try a different keyword or clear filters to browse all guides.</p>
                <Button onClick={clearFilters} className="bg-[#1E5FAF] hover:bg-[#123E78] text-white">
                  Show All Articles
                </Button>
              </Card>
            ) : (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredPosts.map((post) => (
                  <Card
                    key={post.slug}
                    className="group overflow-hidden border border-slate-200 bg-white hover:border-[#4FA9D9] hover:shadow-xl transition-all flex flex-col h-full py-0 gap-0"
                  >
                    <Link href={`/blog/${post.slug}`} className="relative w-full aspect-[16/10] overflow-hidden block bg-slate-100">
                      <Image
                        src={post.image || "/placeholder.svg"}
                        alt={post.title}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </Link>

                    <CardContent className="p-5 md:p-6 flex flex-col flex-1">
                      <div className="flex items-center justify-between gap-2 text-[11px] mb-3">
                        <Badge
                          variant="outline"
                          className="border-[#4FA9D9]/40 bg-[#F0F8FC] text-[#1E5FAF] font-semibold"
                        >
                          {post.category}
                        </Badge>
                        <span className="text-slate-500 font-medium">{post.readTime}</span>
                      </div>

                      <h2 className="font-bold text-lg text-[#123E78] mb-2 line-clamp-2 group-hover:text-[#1E5FAF] transition-colors">
                        <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                      </h2>

                      <p className="text-sm text-slate-600 mb-4 line-clamp-3 leading-relaxed">
                        {post.excerpt}
                      </p>

                      {/* Key Takeaways */}
                      <div className="mb-4 rounded-xl border border-[#FFB347]/35 bg-[#FFF7EC]/70 p-3 flex-1">
                        <p className="text-[10px] font-bold uppercase tracking-wider text-[#C2410C] mb-1.5">
                          Key Takeaways
                        </p>
                        <ul className="space-y-1 text-xs text-slate-700">
                          {post.takeaways.slice(0, 2).map((t) => (
                            <li key={t} className="flex items-start gap-1.5">
                              <CheckCircle2 className="h-3.5 w-3.5 text-[#F57C00] shrink-0 mt-0.5" />
                              <span className="line-clamp-2">{t}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="flex items-center justify-between pt-3 border-t border-slate-100 mt-auto">
                        <span className="text-[11px] text-slate-400 font-medium">{post.date}</span>
                        <Link
                          href={`/blog/${post.slug}`}
                          className="inline-flex items-center gap-1 text-xs font-bold text-[#1E5FAF] hover:text-[#F57C00] transition-colors"
                        >
                          Read guide <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Clean Full-Width Bottom Advisory Band (Replaces Right Sidebar!) */}
      <section className="py-14 md:py-18 bg-gradient-to-br from-[#123E78] via-[#1E5FAF] to-[#3288C9] text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-4">
              <Badge className="bg-white/15 text-[#FFB347] border border-white/25 hover:bg-white/15">
                <Sparkles className="h-3.5 w-3.5 mr-1.5" />
                Free 1-on-1 Review
              </Badge>
              <h2 className="text-3xl md:text-4xl font-extrabold leading-tight">
                Want Help Applying These Guides to <span className="text-[#FFB347]">Your Plan?</span>
              </h2>
              <p className="text-sm md:text-base text-sky-100/90 leading-relaxed">
                Face-to-Face consultations in Mumbai, Thane, Palghar, Navi Mumbai &amp; Pune — plus Online Video &amp; Phone calls across India.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <ScheduleCallButton
                  size="lg"
                  variant="secondary"
                  label="Book Free Appointment"
                  className="bg-gradient-to-r from-[#F57C00] to-[#FF9800] hover:from-[#E06D00] hover:to-[#F57C00] text-white font-bold"
                />
                <WhatsAppButton
                  size="lg"
                  variant="secondary"
                  label="WhatsApp Business"
                  className="bg-[#25D366] hover:bg-[#1ebe5a] text-white font-bold"
                />
              </div>
            </div>
            <div className="lg:col-span-6">
              <LeadCaptureForm compact />
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
