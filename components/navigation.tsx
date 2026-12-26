"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState } from "react"
import { ChevronDown, Instagram, Menu, X } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { WhatsAppButton } from "@/components/whatsapp-button"
import { ScheduleCallButton } from "@/components/schedule-call-button"
import { SITE_CONFIG } from "@/lib/site-config"

export function Navigation() {
  const pathname = usePathname()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const insuranceLinks = [
    { href: "/compare?tab=term", label: "Term Insurance" },
    { href: "/learn#term-vs-savings", label: "Life & Savings Plans" },
    { href: "/compare?tab=health", label: "Health & Family Floater" },
    { href: "/motor-insurance", label: "Motor Insurance (Car/Bike)" },
    { href: "/compare", label: "Compare All Plans" },
  ]

  const investmentLinks = [
    { href: "/investments#sip", label: "SIP Planning" },
    { href: "/investments#mutual-funds", label: "Mutual Funds" },
    { href: "/investments#pms", label: "PMS (Portfolio Management)" },
    { href: "/investments#swp", label: "SWP (Monthly Income)" },
    { href: "/investments#bonds", label: "Bonds & Fixed Income" },
    { href: "/investments", label: "All Wealth Solutions" },
  ]

  const toolsLinks = [
    { href: "/#tools-hub", label: "Premium Calculator" },
    { href: "/policy-check", label: "Policy Health Check" },
    { href: "/calculator", label: "Coverage, SIP & Pension Tools" },
    { href: "/ai-assistant", label: "AI Assistant" },
    { href: "/claims", label: "Claims Guide" },
    { href: "/blog", label: "Blog & Guides" },
    { href: "/faq", label: "FAQ" },
    { href: "/testimonials", label: "Testimonials" },
    { href: "/transparency", label: "Trust & Transparency" },
    { href: "/whatsapp-us", label: "WhatsApp Us" },
  ]

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/"
    return pathname?.startsWith(href.split("#")[0].split("?")[0])
  }

  return (
    <nav className="border-b border-slate-200/80 bg-white/95 sticky top-0 z-50 backdrop-blur-md">
      <div className="container mx-auto px-4 py-2.5 md:py-3">
        <div className="max-w-6xl mx-auto flex items-center justify-between min-h-[56px] gap-4">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 shrink-0 group">
            <img src="/logo.png" alt={`${SITE_CONFIG.name} Logo`} className="h-8 w-8 object-contain" />
            <div className="flex flex-col leading-tight">
              <span className="text-base sm:text-lg md:text-xl font-extrabold text-[#1E5FAF] tracking-tight">
                Life Cover <span className="text-[#F57C00]">Now</span>
              </span>
              <span className="text-[9px] sm:text-[10px] font-semibold text-slate-500 tracking-wide uppercase">
                Insurance &amp; Wealth
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-5 xl:gap-6">
            <Link
              href="/"
              className={`text-sm font-medium transition-colors py-2 border-b-2 ${
                isActive("/") ? "text-primary border-primary" : "text-foreground/75 border-transparent hover:text-primary"
              }`}
            >
              Home
            </Link>

            <DropdownMenu>
              <DropdownMenuTrigger className="flex items-center gap-1 text-sm font-medium text-foreground/75 hover:text-primary transition-colors py-2 outline-hidden cursor-pointer">
                Insurance
                <ChevronDown className="w-4 h-4" />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="w-56">
                {insuranceLinks.map((link) => (
                  <DropdownMenuItem key={link.href} asChild>
                    <Link href={link.href} className="cursor-pointer min-h-[38px] flex items-center">
                      {link.label}
                    </Link>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            <DropdownMenu>
              <DropdownMenuTrigger
                className={`flex items-center gap-1 text-sm font-medium transition-colors py-2 outline-hidden cursor-pointer ${
                  isActive("/investments") ? "text-primary" : "text-foreground/75 hover:text-primary"
                }`}
              >
                Investments
                <ChevronDown className="w-4 h-4" />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="w-60">
                {investmentLinks.map((link, idx) => (
                  <div key={link.href}>
                    {idx === investmentLinks.length - 1 && <DropdownMenuSeparator />}
                    <DropdownMenuItem asChild>
                      <Link href={link.href} className="cursor-pointer min-h-[38px] flex items-center font-medium">
                        {link.label}
                      </Link>
                    </DropdownMenuItem>
                  </div>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            <DropdownMenu>
              <DropdownMenuTrigger className="flex items-center gap-1 text-sm font-medium text-foreground/75 hover:text-primary transition-colors py-2 outline-hidden cursor-pointer">
                Tools & Guides
                <ChevronDown className="w-4 h-4" />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-60">
                {toolsLinks.map((link, idx) => (
                  <div key={link.href}>
                    {idx === 3 && <DropdownMenuSeparator />}
                    <DropdownMenuItem asChild>
                      <Link href={link.href} className="cursor-pointer min-h-[38px] flex items-center">
                        {link.label}
                      </Link>
                    </DropdownMenuItem>
                  </div>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            <Link
              href="/life-stages"
              className={`text-sm font-semibold transition-colors py-2 border-b-2 ${
                isActive("/life-stages")
                  ? "text-[#F57C00] border-[#F57C00]"
                  : "text-[#1E5FAF] border-transparent hover:text-[#F57C00]"
              }`}
            >
              By Age
            </Link>

            <Link
              href="/about"
              className={`text-sm font-medium transition-colors py-2 border-b-2 ${
                isActive("/about") ? "text-primary border-primary" : "text-foreground/75 border-transparent hover:text-primary"
              }`}
            >
              About
            </Link>

            <div className="flex items-center gap-2.5 pl-2">
              <a
                href={SITE_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                title={`Follow ${SITE_CONFIG.instagramHandle}`}
                className="w-9 h-9 rounded-full bg-gradient-to-br from-purple-600 via-pink-500 to-orange-400 text-white flex items-center justify-center hover:scale-105 transition-transform shadow-sm"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <ScheduleCallButton
                size="sm"
                label="Book Call"
                className="bg-gradient-to-r from-[#F57C00] to-[#FF9800] hover:from-[#E06D00] hover:to-[#F57C00] text-white font-bold shadow-sm"
              />
              <WhatsAppButton
                size="sm"
                variant="outline"
                className="border-emerald-300 text-emerald-800 hover:bg-emerald-50"
                label="WhatsApp"
              />
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2.5 min-h-[44px] min-w-[44px] flex items-center justify-center rounded-lg hover:bg-muted transition-colors"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25 }}
              className="lg:hidden pt-3 pb-5 border-t mt-3 overflow-hidden"
            >
              <div className="flex flex-col gap-1 max-h-[75vh] overflow-y-auto pr-1">
                <Link
                  href="/"
                  onClick={() => setMobileMenuOpen(false)}
                  className={`py-2.5 px-3 rounded-lg text-sm font-semibold ${
                    isActive("/") ? "bg-primary/10 text-primary" : "hover:bg-muted"
                  }`}
                >
                  Home
                </Link>

                <p className="text-[11px] font-bold uppercase tracking-wider text-blue-700 px-3 pt-3 pb-1">
                  Insurance
                </p>
                {insuranceLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="py-2 px-3 rounded-lg text-sm hover:bg-muted text-foreground/85"
                  >
                    {link.label}
                  </Link>
                ))}

                <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-700 px-3 pt-3 pb-1">
                  Investments & Wealth
                </p>
                {investmentLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="py-2 px-3 rounded-lg text-sm hover:bg-muted text-foreground/85"
                  >
                    {link.label}
                  </Link>
                ))}

                <p className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground px-3 pt-3 pb-1">
                  Tools & Resources
                </p>
                {toolsLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="py-2 px-3 rounded-lg text-sm hover:bg-muted text-foreground/85"
                  >
                    {link.label}
                  </Link>
                ))}

                <Link
                  href="/life-stages"
                  onClick={() => setMobileMenuOpen(false)}
                  className={`py-2.5 px-3 rounded-lg text-sm font-bold ${
                    isActive("/life-stages") ? "bg-[#FFF7EC] text-[#F57C00]" : "text-[#F57C00] hover:bg-[#FFF7EC]"
                  }`}
                >
                  Plan by Age (Life Stages)
                </Link>

                <Link
                  href="/about"
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-2.5 px-3 rounded-lg text-sm font-semibold hover:bg-muted mt-1"
                >
                  About Us
                </Link>

                <div className="pt-4 mt-2 border-t flex flex-col gap-2.5 px-1">
                  <ScheduleCallButton size="lg" className="w-full" label="Book Free Appointment" />
                  <WhatsAppButton
                    size="lg"
                    variant="outline"
                    className="w-full border-emerald-300 text-emerald-800 hover:bg-emerald-50"
                    label="Chat on WhatsApp Business"
                  />
                  <a
                    href={SITE_CONFIG.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 py-2.5 text-sm font-semibold text-pink-700 hover:underline"
                  >
                    <Instagram className="w-4 h-4" />
                    Follow {SITE_CONFIG.instagramHandle}
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  )
}

export default Navigation
