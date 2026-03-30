"use client"

import { Star, Quote } from "lucide-react"

const reviews = [
  {
    name: "Johan M.",
    rating: 5,
    text: "Great vibe, perfect for Sunday lunch. The steaks are always on point and the service is friendly. Our regular spot!",
    date: "2 weeks ago",
  },
  {
    name: "Priya S.",
    rating: 4,
    text: "Good value and relaxed atmosphere. Kids loved the play area while we enjoyed our meal. Will definitely be back.",
    date: "1 month ago",
  },
  {
    name: "Marcus D.",
    rating: 5,
    text: "Busy, energetic, fun place to watch sports. Best pool tables in Boksburg. Cold beers and great company!",
    date: "3 weeks ago",
  },
  {
    name: "Sarah L.",
    rating: 4,
    text: "The fish and chips here are amazing! Staff remembers your name after a few visits. Real community feel.",
    date: "2 months ago",
  },
  {
    name: "Thabo K.",
    rating: 5,
    text: "Been coming here for years. The breakfast is legendary and the prices are fair. Top Shots is the real deal.",
    date: "1 week ago",
  },
  {
    name: "Linda V.",
    rating: 4,
    text: "Perfect spot for after-work drinks. Love the atmosphere and the menu has something for everyone.",
    date: "3 weeks ago",
  },
]

export function ReviewsSection() {
  return (
    <section id="reviews" className="py-20 md:py-32 bg-secondary/30 relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-primary font-medium uppercase tracking-wider text-sm">
            Reviews
          </span>
          <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl text-foreground mt-3 mb-4">
            WHAT <span className="text-primary">LOCALS SAY</span>
          </h2>
          
          {/* Rating Summary */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <div className="glass-card rounded-full px-6 py-3 flex items-center gap-3">
              <div className="flex">
                {[1, 2, 3, 4].map((star) => (
                  <Star key={star} className="w-5 h-5 fill-primary text-primary" />
                ))}
                <Star className="w-5 h-5 fill-primary/30 text-primary" />
              </div>
              <span className="font-heading text-2xl text-foreground">4.1</span>
              <span className="text-muted-foreground">/ 5</span>
            </div>
            <span className="text-muted-foreground">Based on 1,195+ reviews</span>
          </div>
        </div>

        {/* Reviews Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((review, index) => (
            <div
              key={index}
              className="glass-card rounded-2xl p-6 hover:border-primary/40 transition-all hover:-translate-y-1"
            >
              {/* Quote Icon */}
              <Quote className="w-8 h-8 text-primary/30 mb-4" />

              {/* Review Text */}
              <p className="text-foreground leading-relaxed mb-6">&quot;{review.text}&quot;</p>

              {/* Reviewer Info */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                    <span className="font-heading text-primary">{review.name[0]}</span>
                  </div>
                  <div>
                    <p className="font-medium text-foreground">{review.name}</p>
                    <p className="text-muted-foreground text-sm">{review.date}</p>
                  </div>
                </div>
                <div className="flex">
                  {Array.from({ length: review.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Google Reviews Link */}
        <div className="text-center mt-12">
          <a 
            href="https://www.google.com/maps/place/Top+Shots+Saloon" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors"
          >
            See all reviews on Google
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  )
}
