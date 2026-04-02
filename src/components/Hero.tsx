"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { ChevronDown, Star, MapPin } from "lucide-react"
import Link from "next/link"

export function Hero() {
  return (
    <section id="hero" className="relative h-screen w-full overflow-hidden flex items-center justify-center">
      {/* Background with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-[10s] scale-110 hover:scale-100"
        style={{
          backgroundImage: 'url("https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?q=80&w=2070&auto=format&fit=crop")',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-coal-900/60 via-coal-900/40 to-coal-900/80" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col items-center gap-6"
        >
          {/* Rating Badge */}
          <div className="flex items-center gap-2 px-4 py-1.5 glass-dark rounded-full border border-gold-500/30">
            <div className="flex gap-1 text-gold-400">
              {[...Array(4)].map((_, i) => (
                <Star key={i} className="h-3.5 w-3.5 fill-gold-500" />
              ))}
              <Star className="h-3.5 w-3.5 fill-gold-500/30" />
            </div>
            <span className="text-xs font-bold text-cream-50 uppercase tracking-widest">
              3.6 Rating (1300+ Reviews)
            </span>
          </div>

          <h1 className="text-5xl md:text-8xl font-serif font-bold text-cream-50 tracking-tight leading-[1.1]">
            <span className="block italic font-normal text-gold-500 text-3xl md:text-4xl mb-2">
              Discover the Heart of Indore
            </span>
            Hotel New Sunder
          </h1>

          <p className="text-lg md:text-xl text-cream-100/80 max-w-2xl font-light tracking-wide leading-relaxed">
            Experience premium comfort and warm hospitality. Located just 7 minutes from the railway station, providing the perfect gateway to your Indore visit.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mt-8">
            <Link 
              href="#booking"
              className="px-10 py-4 bg-gold-500 hover:bg-gold-600 text-white rounded-full text-lg font-bold shadow-2xl shadow-gold-500/40 transition-all hover:scale-105 active:scale-95"
            >
              Book Your Stay
            </Link>
            <Link 
              href="#rooms"
              className="px-10 py-4 glass-dark text-white rounded-full text-lg font-bold border border-white/20 hover:border-gold-500/50 transition-all hover:scale-105"
            >
              Explore Rooms
            </Link>
          </div>

          <div className="flex items-center gap-6 mt-12 text-cream-50/60 text-sm font-medium">
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-gold-500" />
              <span>Tukoganj, Indore</span>
            </div>
            <div className="h-4 w-[1px] bg-white/20" />
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              <span>Free WiFi & AC Rooms</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-cream-50/40"
      >
        <span className="text-[10px] uppercase tracking-[0.3em] font-bold">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <ChevronDown className="h-5 w-5" />
        </motion.div>
      </motion.div>
    </section>
  )
}
