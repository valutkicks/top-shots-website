"use client"

import { Users, Utensils, Beer, Heart } from "lucide-react"
import Image from "next/image"

const features = [
  {
    icon: Utensils,
    title: "Great Value Meals",
    description: "From hearty steaks to classic pub favorites, our menu delivers quality at prices that keep you coming back.",
  },
  {
    icon: Beer,
    title: "Cold Drinks",
    description: "Ice-cold beers, crafted cocktails, and a full bar to quench your thirst after a long day.",
  },
  {
    icon: Users,
    title: "Social Atmosphere",
    description: "Whether you&apos;re catching the game or celebrating with friends, the vibe is always welcoming.",
  },
  {
    icon: Heart,
    title: "Community First",
    description: "We&apos;re not just a bar—we&apos;re Boksburg&apos;s living room. Families, friends, and neighbors all welcome.",
  },
]

export function AboutSection() {
  return (
    <section id="about" className="py-20 md:py-32 bg-background relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Content Side */}
          <div className="order-2 lg:order-1">
            <span className="text-primary font-medium uppercase tracking-wider text-sm">
              About Us
            </span>
            <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl text-foreground mt-3 mb-6">
              MORE THAN JUST
              <br />
              <span className="text-primary">A BAR & GRILL</span>
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-8">
              Top Shots Saloon has been serving Boksburg&apos;s community for years. We&apos;re the place 
              where friends meet after work, families gather for Sunday lunch, and sports fans cheer 
              together. Our mission is simple: great food, cold drinks, and a space where everyone 
              feels at home.
            </p>

            {/* Feature Grid */}
            <div className="grid sm:grid-cols-2 gap-6">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="group flex gap-4 p-4 rounded-xl glass-card hover:border-primary/40 transition-all hover:-translate-y-1"
                >
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors">
                    <feature.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-heading text-lg text-foreground mb-1">{feature.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Image Side */}
          <div className="order-1 lg:order-2 relative">
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden">
              <Image
                src="/images/pool-area.jpg"
                alt="Pool table area at Top Shots Saloon"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
            </div>
            
            {/* Floating Stats Card */}
            <div className="absolute -bottom-6 -left-6 glass-card rounded-xl p-6 animate-float">
              <div className="flex items-center gap-4">
                <div className="text-center">
                  <p className="font-heading text-3xl text-primary">4.1</p>
                  <p className="text-muted-foreground text-sm">Rating</p>
                </div>
                <div className="w-px h-12 bg-border" />
                <div className="text-center">
                  <p className="font-heading text-3xl text-foreground">1,195+</p>
                  <p className="text-muted-foreground text-sm">Reviews</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
