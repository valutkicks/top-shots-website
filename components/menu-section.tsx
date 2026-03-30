"use client"

import { Coffee, Egg, Beef, Drumstick, Fish, Utensils } from "lucide-react"
import Image from "next/image"

const menuItems = [
  {
    name: "Topshots Breakfast",
    description: "Start your day right with our legendary full breakfast",
    icon: Egg,
    image: "/images/breakfast.jpg",
    featured: true,
  },
  {
    name: "200g Steak, Egg & Chips",
    description: "Perfectly grilled steak with farm-fresh egg and golden chips",
    icon: Beef,
    image: "/images/steak-plate.jpg",
    featured: true,
  },
  {
    name: "Fish & Chips",
    description: "Crispy battered fish with hand-cut chips and tartar sauce",
    icon: Fish,
    image: "/images/fish-chips.jpg",
    featured: true,
  },
  {
    name: "Surf & Turf",
    description: "The best of both worlds - steak and seafood perfection",
    icon: Beef,
  },
  {
    name: "Chicken Schnitzel Special",
    description: "Golden crumbed chicken served with sides",
    icon: Drumstick,
  },
  {
    name: "Cottage Pie",
    description: "Homestyle comfort food at its finest",
    icon: Utensils,
  },
  {
    name: "Chicken Wrap",
    description: "Fresh grilled chicken in a warm tortilla wrap",
    icon: Drumstick,
  },
  {
    name: "Calamari Steak",
    description: "Tender calamari, grilled to perfection",
    icon: Fish,
  },
  {
    name: "Chicken Livers Starter",
    description: "A local favorite, rich and flavorful",
    icon: Utensils,
  },
  {
    name: "Coffee",
    description: "Hot, fresh coffee to keep you going",
    icon: Coffee,
  },
  {
    name: "Steak & Egg",
    description: "Classic combination, perfectly executed",
    icon: Beef,
  },
]

export function MenuSection() {
  const featuredItems = menuItems.filter((item) => item.featured)
  const otherItems = menuItems.filter((item) => !item.featured)

  return (
    <section id="menu" className="py-20 md:py-32 bg-secondary/30 relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-1/2 left-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-primary font-medium uppercase tracking-wider text-sm">
            Our Menu
          </span>
          <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl text-foreground mt-3 mb-4">
            SIGNATURE <span className="text-primary">DISHES</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            From hearty breakfasts to sizzling steaks, our kitchen serves up classic South African 
            pub grub that keeps locals coming back for more.
          </p>
        </div>

        {/* Featured Items with Images */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {featuredItems.map((item, index) => (
            <div
              key={index}
              className="group relative rounded-2xl overflow-hidden aspect-[4/5] hover:-translate-y-2 transition-all duration-300"
            >
              <Image
                src={item.image!}
                alt={item.name}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center">
                    <item.icon className="w-4 h-4 text-primary" />
                  </div>
                  <span className="text-primary text-sm font-medium uppercase tracking-wider">Popular</span>
                </div>
                <h3 className="font-heading text-2xl text-foreground mb-1">{item.name}</h3>
                <p className="text-muted-foreground text-sm">{item.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Other Menu Items Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {otherItems.map((item, index) => (
            <div
              key={index}
              className="group glass-card rounded-xl p-5 hover:border-primary/40 transition-all hover:-translate-y-1"
            >
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-3 group-hover:bg-primary/20 transition-colors">
                <item.icon className="w-5 h-5 text-primary" />
              </div>
              <h3 className="font-heading text-lg text-foreground mb-1">{item.name}</h3>
              <p className="text-muted-foreground text-sm">{item.description}</p>
            </div>
          ))}
        </div>

        {/* Note */}
        <p className="text-center text-muted-foreground mt-12 text-sm">
          Full menu available in-store. Ask about our daily specials and Sunday lunch deals!
        </p>
      </div>
    </section>
  )
}
