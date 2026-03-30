"use client"

import { MapPin, Phone, Clock, Navigation } from "lucide-react"
import { Button } from "@/components/ui/button"

export function LocationSection() {
  return (
    <section id="location" className="py-20 md:py-32 bg-background relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-primary font-medium uppercase tracking-wider text-sm">
            Find Us
          </span>
          <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl text-foreground mt-3 mb-4">
            VISIT <span className="text-primary">TOP SHOTS</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Located in the heart of Boksburg, we&apos;re easy to find and always ready to welcome you.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 items-start">
          {/* Contact Info Cards */}
          <div className="space-y-6">
            {/* Address Card */}
            <div className="glass-card rounded-2xl p-6 hover:border-primary/40 transition-all">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-heading text-xl text-foreground mb-2">Address</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    686 Flamingo Centre<br />
                    Trichardt Rd<br />
                    Boksburg, Johannesburg<br />
                    1459
                  </p>
                </div>
              </div>
            </div>

            {/* Phone Card */}
            <div className="glass-card rounded-2xl p-6 hover:border-primary/40 transition-all">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Phone className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-heading text-xl text-foreground mb-2">Phone</h3>
                  <a 
                    href="tel:0842091117" 
                    className="text-primary hover:text-primary/80 transition-colors text-xl font-medium"
                  >
                    084 209 1117
                  </a>
                  <p className="text-muted-foreground text-sm mt-1">Call us for reservations or inquiries</p>
                </div>
              </div>
            </div>

            {/* Hours Card */}
            <div className="glass-card rounded-2xl p-6 hover:border-primary/40 transition-all">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Clock className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-heading text-xl text-foreground mb-2">Hours</h3>
                  <p className="text-muted-foreground">
                    <span className="text-foreground">Open Daily</span><br />
                    Closes at 12 AM
                  </p>
                  <div className="flex items-center gap-2 mt-2">
                    <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                    <span className="text-green-500 text-sm font-medium">Open Now</span>
                  </div>
                </div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                asChild
                size="lg"
                className="bg-primary text-primary-foreground hover:bg-primary/90 flex-1 animate-glow"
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
                className="border-primary/50 text-primary hover:bg-primary hover:text-primary-foreground flex-1"
              >
                <a 
                  href="https://maps.google.com/?q=686+Flamingo+Centre,+Trichardt+Rd,+Boksburg,+Johannesburg,+1459" 
                  target="_blank" 
                  rel="noopener noreferrer"
                >
                  <Navigation className="w-5 h-5 mr-2" />
                  Get Directions
                </a>
              </Button>
            </div>
          </div>

          {/* Map */}
          <div className="glass-card rounded-2xl overflow-hidden h-[400px] lg:h-full lg:min-h-[500px]">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3579.6!2d28.2591!3d-26.2019!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2s686+Flamingo+Centre%2C+Trichardt+Rd%2C+Boksburg!5e0!3m2!1sen!2sza!4v1"
              width="100%"
              height="100%"
              style={{ border: 0, filter: "invert(90%) hue-rotate(180deg)" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Top Shots Saloon Location"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
