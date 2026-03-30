"use client"

import { Phone, MapPin, ChevronDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import Image from "next/image"

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <Image
          src="/images/hero-bar.jpg"
          alt="Top Shots Saloon interior - warm, energetic bar atmosphere"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/50 to-background" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/80 via-transparent to-background/80" />
      </div>

      {/* Animated Ambient Elements */}
      <div className="absolute top-1/4 right-1/4 w-64 h-64 rounded-full bg-primary/20 blur-3xl animate-float opacity-50" />
      <div className="absolute bottom-1/3 left-1/4 w-48 h-48 rounded-full bg-accent/20 blur-3xl animate-float opacity-40" style={{ animationDelay: "2s" }} />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center pt-20">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card text-sm text-primary mb-6 animate-flicker">
          <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
          Open Now · Closes 12 AM
        </div>

        {/* Main Headline */}
        <h1 className="font-heading text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-foreground mb-4 tracking-wide text-balance">
          <span className="neon-text">BOKSBURG&apos;S</span>
          <br />
          <span className="text-primary">LOCAL GRILL</span>
          <br />
          <span className="text-foreground">&amp; HANGOUT SPOT</span>
        </h1>

        {/* Subheadline */}
        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-8 leading-relaxed text-pretty">
          Great food, cold drinks, sports on every screen, and the energy of a true community hangout. 
          This is where Boksburg comes together.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
          <Button
            asChild
            size="lg"
            className="bg-primary text-primary-foreground hover:bg-primary/90 text-lg px-8 py-6 animate-glow w-full sm:w-auto"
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
            className="border-foreground/30 text-foreground hover:bg-foreground/10 text-lg px-8 py-6 w-full sm:w-auto"
          >
            <a href="https://maps.google.com/?q=686+Flamingo+Centre,+Trichardt+Rd,+Boksburg,+Johannesburg,+1459" target="_blank" rel="noopener noreferrer">
              <MapPin className="w-5 h-5 mr-2" />
              Get Directions
            </a>
          </Button>
        </div>

        {/* Quick Info Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 max-w-3xl mx-auto">
          {[
            { label: "Sports", value: "Live Games" },
            { label: "Pool Tables", value: "Available" },
            { label: "Family Friendly", value: "Play Area" },
            { label: "Kitchen", value: "Full Menu" },
          ].map((item, index) => (
            <div
              key={index}
              className="glass-card rounded-xl p-4 hover:border-primary/40 transition-all hover:-translate-y-1"
            >
              <p className="text-primary text-sm font-medium">{item.label}</p>
              <p className="text-foreground font-heading text-lg">{item.value}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <a href="#about" className="text-muted-foreground hover:text-primary transition-colors">
          <ChevronDown className="w-8 h-8" />
        </a>
      </div>
    </section>
  )
}
