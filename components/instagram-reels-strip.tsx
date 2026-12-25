import { ArrowUpRight, Instagram, Play } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { SITE_CONFIG } from "@/lib/site-config"

export function InstagramReelsStrip() {
  return (
    <section className="py-14 md:py-20 bg-white border-t">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <Badge variant="outline" className="mb-3 border-pink-200 bg-pink-50 text-pink-700 font-semibold">
                <Instagram className="h-3.5 w-3.5 mr-1.5 inline" />
                {SITE_CONFIG.instagramHandle} • Short Explainers
              </Badge>
              <h2 className="text-2xl md:text-4xl font-bold text-[#123E78]">
                Watch Bite-Sized Money &amp; Insurance Reels
              </h2>
              <p className="text-sm md:text-base text-muted-foreground mt-1.5 max-w-2xl">
                Quick 60-second lessons breaking down real traps in Health, Term, Motor, SIP &amp; SWP — straight from our Instagram page.
              </p>
            </div>
            <Button
              asChild
              className="self-start md:self-auto bg-gradient-to-r from-purple-600 via-pink-500 to-orange-500 text-white hover:opacity-95 shrink-0"
            >
              <a href={SITE_CONFIG.instagramUrl} target="_blank" rel="noopener noreferrer">
                Follow on Instagram <ArrowUpRight className="h-4 w-4 ml-1" />
              </a>
            </Button>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
            {SITE_CONFIG.featuredReels.map((reel) => (
              <a
                key={reel.id}
                href={reel.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative aspect-[9/14] overflow-hidden rounded-2xl shadow-md hover:shadow-2xl transition-all hover:-translate-y-1 flex flex-col justify-between p-4 md:p-5 text-white"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${reel.gradient}`} />
                <div className="absolute inset-0 bg-black/15 group-hover:bg-black/5 transition-colors" />

                {/* Top tags */}
                <div className="relative z-10 flex items-center justify-between gap-2">
                  <span className="rounded-full bg-white/20 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide backdrop-blur-sm">
                    {reel.tag}
                  </span>
                  <span className="rounded-full bg-black/35 px-2 py-0.5 text-[10px] font-semibold">
                    {reel.duration}
                  </span>
                </div>

                {/* Play Button */}
                <div className="relative z-10 flex items-center justify-center my-auto">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white/25 backdrop-blur-md border border-white/40 group-hover:scale-110 transition-transform shadow-lg">
                    <Play className="h-6 w-6 fill-white text-white ml-0.5" />
                  </div>
                </div>

                {/* Caption */}
                <div className="relative z-10 space-y-1.5">
                  <span className="inline-block text-[10px] font-bold text-[#FFB347] uppercase tracking-wider">
                    {reel.metric}
                  </span>
                  <h3 className="text-sm md:text-base font-bold leading-snug line-clamp-3">
                    {reel.title}
                  </h3>
                  <p className="text-[11px] text-white/80 font-medium inline-flex items-center gap-1">
                    Watch on Instagram <ArrowUpRight className="h-3 w-3" />
                  </p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
