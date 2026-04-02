"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { Hotel, Wifi, Waves, Star, Zap, Award, UtensilsCrossed } from "lucide-react"
import RadialOrbitalTimeline from "@/components/ui/radial-orbital-timeline"

const hotelJourney = [
  {
    id: 1,
    title: "Founded",
    date: "Est. 2008",
    content:
      "Hotel New Sunder was established on Tukoganj Road with a vision to offer warm, premium hospitality at accessible prices for every traveler.",
    category: "History",
    icon: Hotel,
    relatedIds: [2],
    status: "completed" as const,
    energy: 100,
  },
  {
    id: 2,
    title: "Renovation",
    date: "2015",
    content:
      "Complete interior renovation — new furnishings, premium bedding, modern décor, and upgraded bathrooms across all rooms.",
    category: "Infrastructure",
    icon: Award,
    relatedIds: [1, 3],
    status: "completed" as const,
    energy: 90,
  },
  {
    id: 3,
    title: "Tech Upgrade",
    date: "2018",
    content:
      "High-speed fiber internet and smart room controls installed, making Hotel New Sunder the go-to choice for business travelers.",
    category: "Technology",
    icon: Wifi,
    relatedIds: [2, 4],
    status: "completed" as const,
    energy: 78,
  },
  {
    id: 4,
    title: "Pool & Spa",
    date: "2020",
    content:
      "Swimming pool and relaxation lounge added to the property, elevating the leisure experience for families and tourists.",
    category: "Amenities",
    icon: Waves,
    relatedIds: [3, 5],
    status: "completed" as const,
    energy: 85,
  },
  {
    id: 5,
    title: "1300+ Reviews",
    date: "2023",
    content:
      "Achieved a 3.6 rating across 1,300+ verified reviews. Guest satisfaction remains at the heart of everything we do.",
    category: "Recognition",
    icon: Star,
    relatedIds: [4, 6],
    status: "completed" as const,
    energy: 95,
  },
  {
    id: 6,
    title: "Next Chapter",
    date: "2025 →",
    content:
      "Expanding with an in-house restaurant and a dedicated conference facility to serve the growing business travel segment in Indore.",
    category: "Vision",
    icon: UtensilsCrossed,
    relatedIds: [5],
    status: "in-progress" as const,
    energy: 45,
  },
]

export function HotelJourney() {
  return (
    <section className="py-0 bg-coal-900 overflow-hidden relative">
      {/* Top fade */}
      <div className="absolute top-0 left-0 right-0 h-24 bg-gradient-to-b from-white dark:from-coal-800 to-transparent z-10 pointer-events-none" />
      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-cream-50 dark:from-coal-900 to-transparent z-10 pointer-events-none" />

      {/* Background accent blobs */}
      <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-gold-500/5 rounded-full blur-[120px] -translate-y-1/2 pointer-events-none" />
      <div className="absolute top-1/2 right-1/4 w-64 h-64 bg-sage-400/5 rounded-full blur-[80px] -translate-y-1/2 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
        {/* Section Header */}
        <div className="text-center pt-24 pb-8">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm uppercase tracking-[0.3em] text-gold-400 font-bold mb-4"
          >
            Our Milestones
          </motion.h2>
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-serif font-bold text-cream-50 mb-4"
          >
            The Hotel <span className="italic text-gold-500">New Sunder Journey</span>
          </motion.h3>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-cream-100/50 max-w-lg mx-auto font-light"
          >
            Click any node to explore our story — from our founding to the future we're building.
          </motion.p>
        </div>

        {/* Hint */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="flex items-center justify-center gap-2 mb-4"
        >
          <Zap className="h-3 w-3 text-gold-500/60 animate-pulse" />
          <span className="text-[10px] uppercase tracking-[0.3em] text-cream-100/30 font-bold">
            Interactive — tap to explore
          </span>
          <Zap className="h-3 w-3 text-gold-500/60 animate-pulse" />
        </motion.div>
      </div>

      {/* Timeline Canvas */}
      <div className="w-full h-[560px] relative z-20">
        <RadialOrbitalTimeline timelineData={hotelJourney} />
      </div>

      {/* Bottom padding */}
      <div className="pb-16" />
    </section>
  )
}
