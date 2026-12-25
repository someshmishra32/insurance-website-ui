"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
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
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-2xl">Book Your Free Consultation</DialogTitle>
            <DialogDescription className="text-base">
              Pick a preferred date & time for a 1-on-1 call on Insurance or Wealth Management. No obligation, honest guidance.
            </DialogDescription>
          </DialogHeader>
          <LeadCaptureForm
            defaultInterest={defaultInterest}
            prefillNote={prefillNote}
            onSuccess={() => setIsOpen(false)}
          />
        </DialogContent>
      </Dialog>
    </>
  )
}
