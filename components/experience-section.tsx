"use client"

import { Tv, CircleDot, Baby, Beer, Sun, Users } from "lucide-react"

const experiences = [
  {
    icon: Tv,
    title: "Sports Bar Energy",
    description: "Multiple big screens showing live rugby, soccer, cricket, and more. Never miss a game.",
    color: "primary",
  },
  {
    icon: CircleDot,
    title: "Pool Tables",
    description: "Challenge your mates to a game. Our tables are always ready for some friendly competition.",
    color: "accent",
  },
  {
    icon: Baby,
    title: "Kids Play Area",
    description: "Bring the whole family. Our play area keeps the little ones entertained while you relax.",
    color: "primary",
  },
  {
    icon: Beer,
    title: "Pub Atmosphere",
    description: "The perfect blend of casual comfort and lively energy. Your neighborhood hangout spot.",
    color: "accent",
  },
  {
    icon: Sun,
    title: "Sunday Specials",
    description: "Join us for legendary Sunday lunch deals that have become a Boksburg tradition.",
    color: "primary",
  },
  {
    icon: Users,
    title: "Community Hub",
    description: "More than a bar—we're where Boksburg comes together. Events, celebrations, and memories.",
    color: "accent",
  },
]

export function ExperienceSection() {
  return (
    <section id="experience" className="py-20 md:py-32 bg-background relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-1/4 w-64 h-64 bg-accent/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-primary font-medium uppercase tracking-wider text-sm">
            The Experience
          </span>
          <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl text-foreground mt-3 mb-4">
            MORE THAN <span className="text-primary">JUST FOOD</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Step into Top Shots and you&apos;ll feel it immediately—the energy of a place where 
            good times are guaranteed.
          </p>
        </div>

        {/* Experience Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {experiences.map((exp, index) => (
            <div
              key={index}
              className="group glass-card rounded-2xl p-8 hover:border-primary/40 transition-all hover:-translate-y-2 relative overflow-hidden"
            >
              {/* Background Glow */}
              <div 
                className={`absolute top-0 right-0 w-32 h-32 rounded-full blur-3xl opacity-0 group-hover:opacity-30 transition-opacity ${
                  exp.color === "primary" ? "bg-primary" : "bg-accent"
                }`} 
              />

              <div 
                className={`w-14 h-14 rounded-xl flex items-center justify-center mb-6 transition-colors ${
                  exp.color === "primary" 
                    ? "bg-primary/10 group-hover:bg-primary/20" 
                    : "bg-accent/10 group-hover:bg-accent/20"
                }`}
              >
                <exp.icon 
                  className={`w-7 h-7 ${
                    exp.color === "primary" ? "text-primary" : "text-accent"
                  }`} 
                />
              </div>

              <h3 className="font-heading text-2xl text-foreground mb-3">{exp.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{exp.description}</p>
            </div>
          ))}
        </div>

        {/* Bottom Banner */}
        <div className="mt-16 glass-card rounded-2xl p-8 md:p-12 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-accent/5" />
          <div className="relative">
            <h3 className="font-heading text-3xl md:text-4xl text-foreground mb-4">
              COME FOR THE FOOD, <span className="text-primary">STAY FOR THE VIBE</span>
            </h3>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Whether you&apos;re watching the big game, shooting pool with friends, or enjoying a family 
              meal, Top Shots Saloon is your home away from home in Boksburg.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
