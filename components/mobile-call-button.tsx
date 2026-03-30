"use client"

import { Phone, Navigation } from "lucide-react"

export function MobileCallButton() {
  return (
    <>
      {/* Mobile Sticky Call Button */}
      <div className="fixed bottom-4 left-4 right-4 md:hidden z-50 flex gap-3">
        <a
          href="tel:0842091117"
          className="flex-1 flex items-center justify-center gap-2 bg-primary text-primary-foreground py-4 rounded-full font-medium animate-pulse-glow shadow-lg"
        >
          <Phone className="w-5 h-5" />
          Call Now
        </a>
        <a
          href="https://maps.google.com/?q=686+Flamingo+Centre,+Trichardt+Rd,+Boksburg,+Johannesburg,+1459"
          target="_blank"
          rel="noopener noreferrer"
          className="w-14 h-14 flex items-center justify-center bg-secondary text-foreground rounded-full shadow-lg border border-border"
          aria-label="Get Directions"
        >
          <Navigation className="w-5 h-5" />
        </a>
      </div>

      {/* Desktop Floating Directions Button */}
      <a
        href="https://maps.google.com/?q=686+Flamingo+Centre,+Trichardt+Rd,+Boksburg,+Johannesburg,+1459"
        target="_blank"
        rel="noopener noreferrer"
        className="hidden md:flex fixed bottom-6 right-6 z-50 items-center gap-2 glass-card px-5 py-3 rounded-full text-foreground hover:text-primary hover:border-primary/40 transition-all shadow-lg"
      >
        <Navigation className="w-5 h-5" />
        <span className="font-medium">Get Directions</span>
      </a>
    </>
  )
}
