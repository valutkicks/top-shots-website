"use client"

import { Phone, MapPin, Facebook } from "lucide-react"
import { Button } from "@/components/ui/button"

export function FinalCTA() {
  return (
    <section className="py-20 md:py-32 bg-secondary/50 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-primary/10 blur-3xl" />

      <div className="container mx-auto px-4 relative">
        <div className="max-w-4xl mx-auto text-center">
          {/* Main Headline */}
          <h2 className="font-heading text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-foreground mb-6 tracking-wide">
            <span className="block">GOOD FOOD.</span>
            <span className="block text-primary neon-text">GOOD PEOPLE.</span>
            <span className="block">GOOD TIMES.</span>
          </h2>

          <p className="text-muted-foreground text-xl max-w-2xl mx-auto mb-10">
            Join us at Boksburg&apos;s favorite neighborhood hangout. Cold drinks are waiting, 
            the grill is hot, and there&apos;s always a seat at the bar for you.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <Button
              asChild
              size="lg"
              className="bg-primary text-primary-foreground hover:bg-primary/90 text-lg px-10 py-7 animate-pulse-glow w-full sm:w-auto"
            >
              <a href="tel:0842091117">
                <Phone className="w-5 h-5 mr-2" />
                Call Now
              </a>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-foreground/30 text-foreground hover:bg-foreground/10 text-lg px-10 py-7 w-full sm:w-auto"
            >
              <a 
                href="https://maps.google.com/?q=686+Flamingo+Centre,+Trichardt+Rd,+Boksburg,+Johannesburg,+1459" 
                target="_blank" 
                rel="noopener noreferrer"
              >
                <MapPin className="w-5 h-5 mr-2" />
                Visit Today
              </a>
            </Button>
          </div>

          {/* Social / Footer Info */}
          <div className="flex flex-col items-center gap-6 pt-12 border-t border-border">
            <div className="flex items-center gap-6">
              <a 
                href="#" 
                className="w-12 h-12 rounded-full glass-card flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/40 transition-all"
                aria-label="Follow us on Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
            </div>
            
            <div className="text-center">
              <p className="text-muted-foreground">
                686 Flamingo Centre, Trichardt Rd, Boksburg
              </p>
              <p className="text-muted-foreground">
                <a href="tel:0842091117" className="hover:text-primary transition-colors">
                  084 209 1117
                </a>
                {" · "}
                Open Daily until 12 AM
              </p>
            </div>

            <p className="text-muted-foreground/50 text-sm">
              © {new Date().getFullYear()} Top Shots Saloon. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
