"use client"

import { Button } from "@/components/ui/button"
import { MessageCircle } from "lucide-react"
import { trackConversionEvent } from "@/lib/analytics"
import { getWhatsAppUrl } from "@/lib/site-config"

interface WhatsAppButtonProps {
  variant?: "default" | "outline" | "secondary" | "ghost"
  size?: "default" | "sm" | "lg"
  className?: string
  message?: string
  label?: string
}

export function WhatsAppButton({
  variant = "default",
  size = "default",
  className,
  message,
  label = "WhatsApp Us",
}: WhatsAppButtonProps) {
  const handleClick = () => {
    trackConversionEvent("whatsapp_clicked", label)
    window.open(getWhatsAppUrl(message), "_blank", "noopener,noreferrer")
  }

  return (
    <Button variant={variant} size={size} onClick={handleClick} className={`gap-2 cursor-pointer ${className || ""}`}>
      <MessageCircle className="w-4 h-4 shrink-0" />
      {label}
    </Button>
  )
}
