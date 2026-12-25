"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { LeadCaptureForm } from "@/components/lead-capture-form"
import { Calendar } from "lucide-react"

interface ScheduleCallButtonProps {
  variant?: "default" | "secondary" | "outline" | "ghost"
  size?: "default" | "sm" | "lg"
  className?: string
  defaultInterest?: string
  label?: string
  prefillNote?: string
}

export function ScheduleCallButton({
  variant = "default",
  size = "default",
  className,
  defaultInterest = "not_sure",
  label = "Book Appointment",
  prefillNote,
}: ScheduleCallButtonProps) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      <Button variant={variant} size={size} className={`cursor-pointer ${className || ""}`} onClick={() => setIsOpen(true)}>
        <Calendar className="w-4 h-4 mr-2 shrink-0" />
        {label}
      </Button>

      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="max-w-2xl max-h-[92vh] overflow-y-auto p-0 border-0 bg-transparent shadow-none sm:rounded-2xl [&>button]:top-3.5 [&>button]:right-3.5 [&>button]:z-20 [&>button]:text-white [&>button]:opacity-90 [&>button]:hover:opacity-100 [&>button]:hover:bg-white/15 [&>button]:rounded-full [&>button]:p-1.5 [&>button]:transition-colors">
          <DialogTitle className="sr-only">Book Your Free Consultation</DialogTitle>
          <DialogDescription className="sr-only">
            Pick a preferred date and time for a 1-on-1 call on Insurance or Wealth Management.
          </DialogDescription>
          <LeadCaptureForm
            defaultInterest={defaultInterest}
            prefillNote={prefillNote}
            compact
            inModal
            onSuccess={() => setIsOpen(false)}
          />
        </DialogContent>
      </Dialog>
    </>
  )
}
