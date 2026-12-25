"use client"

import { MessageCircle, Instagram, Facebook } from "lucide-react"
import { trackConversionEvent } from "@/lib/analytics"
import { useEffect, useState } from "react"
import { SITE_CONFIG, getWhatsAppUrl } from "@/lib/site-config"

export function FloatingWhatsApp() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 250)
    }
    handleScroll()
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const handleWhatsAppClick = () => {
    trackConversionEvent("whatsapp_clicked", "Floating WhatsApp button clicked")
    window.open(
      getWhatsAppUrl("Hi, I'm on your website and would like to speak with an advisor."),
      "_blank",
      "noopener,noreferrer"
    )
  }

  const handleSocialClick = (platform: string, url: string) => {
    trackConversionEvent(`${platform}_clicked`, `Floating ${platform} button clicked`)
    window.open(url, "_blank", "noopener,noreferrer")
  }

  return (
    <div
      className={`fixed bottom-5 md:bottom-7 right-4 md:right-7 z-40 flex flex-col items-center gap-3 transition-all duration-300 ${
        isVisible ? "translate-y-0 opacity-100" : "translate-y-20 opacity-0 pointer-events-none"
      }`}
    >
      {/* Instagram */}
      <button
        onClick={() => handleSocialClick("instagram", SITE_CONFIG.instagramUrl)}
        className="p-3 md:p-3.5 bg-gradient-to-br from-purple-600 via-pink-500 to-orange-400 text-white rounded-full shadow-xl transition-all duration-300 hover:scale-110 active:scale-95 min-h-[48px] md:min-h-[52px] min-w-[48px] md:min-w-[52px] flex items-center justify-center cursor-pointer"
        aria-label={`Follow us on Instagram (${SITE_CONFIG.instagramHandle})`}
        title={`Follow ${SITE_CONFIG.instagramHandle}`}
      >
        <Instagram className="w-5 h-5" />
      </button>

      {/* Facebook */}
      <button
        onClick={() => handleSocialClick("facebook", SITE_CONFIG.facebookUrl)}
        className="p-3 md:p-3.5 bg-[#1877F2] text-white rounded-full shadow-xl transition-all duration-300 hover:scale-110 active:scale-95 min-h-[48px] md:min-h-[52px] min-w-[48px] md:min-w-[52px] flex items-center justify-center cursor-pointer"
        aria-label="Follow us on Facebook"
        title="Follow us on Facebook"
      >
        <Facebook className="w-5 h-5 fill-current" />
      </button>

      {/* WhatsApp Business */}
      <button
        onClick={handleWhatsAppClick}
        className="p-3.5 md:p-4 bg-[#25D366] text-white rounded-full shadow-2xl transition-all duration-300 hover:scale-110 active:scale-95 min-h-[52px] md:min-h-[56px] min-w-[52px] md:min-w-[56px] flex items-center justify-center relative cursor-pointer"
        aria-label="Chat on WhatsApp Business"
        title="Chat on WhatsApp Business"
      >
        <MessageCircle className="w-6 h-6 fill-current" />
        <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-20 -z-10" />
      </button>
    </div>
  )
}
