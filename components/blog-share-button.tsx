"use client"

import { useState } from "react"
import { Check, Share2 } from "lucide-react"
import { Button } from "@/components/ui/button"

export function BlogShareButton({ title, text }: { title: string; text?: string }) {
  const [copied, setCopied] = useState(false)

  const handleShare = async () => {
    const url = typeof window !== "undefined" ? window.location.href : ""
    try {
      if (navigator.share) {
        await navigator.share({ title, text: text || title, url })
        return
      }
    } catch {
      // User cancelled share sheet or unsupported — fall back to clipboard copy
    }

    try {
      await navigator.clipboard.writeText(url)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // Ignore clipboard failures in restricted contexts
    }
  }

  return (
    <Button
      type="button"
      variant="ghost"
      size="sm"
      onClick={handleShare}
      className="gap-2 text-[#1E5FAF] hover:bg-[#E8F4FC] hover:text-[#123E78] cursor-pointer"
    >
      {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Share2 className="w-4 h-4" />}
      <span className="hidden sm:inline">{copied ? "Link Copied!" : "Share"}</span>
    </Button>
  )
}
