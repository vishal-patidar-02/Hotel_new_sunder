"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { MapPin, Star, Utensils, Coffee } from "lucide-react"

const nearbyHotels = [
  {
    name: "Sayaji Indore",
    distance: "3.5 km",
    rating: 4.5,
    type: "Luxury",
    image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?q=80&w=1000&auto=format&fit=crop"
  },
  {
    name: "Radisson Blu",
    distance: "5.2 km",
    rating: 4.4,
    type: "Premium",
    image: "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?q=80&w=1000&auto=format&fit=crop"
  },
  {
    name: "Lemon Tree Hotel",
    distance: "2.1 km",
    rating: 4.1,
    type: "Business",
    image: "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?q=80&w=1000&auto=format&fit=crop"
  }
]

export function NearbyHotels() {
  return (
    <section className="py-24 bg-cream-50 dark:bg-coal-900 border-t border-gold-500/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm uppercase tracking-[0.3em] text-gold-600 font-bold mb-4"
          >
            Explore the Area
          </motion.h2>
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl font-serif font-bold text-coal-900 dark:text-cream-50"
          >
            Nearby <span className="italic text-gold-500">Landmarks & Hotels</span>
          </motion.h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {nearbyHotels.map((hotel, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="group bg-white dark:bg-coal-800 rounded-3xl overflow-hidden shadow-lg border border-gold-500/5"
            >
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={hotel.image} 
                  alt={hotel.name} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute top-4 right-4 px-3 py-1 bg-white/90 dark:bg-coal-900/90 rounded-full text-[10px] font-bold uppercase tracking-widest text-gold-600">
                  {hotel.type}
                </div>
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="text-xl font-bold text-coal-900 dark:text-cream-50">{hotel.name}</h4>
                  <div className="flex items-center gap-1 text-gold-500">
                    <Star className="h-3 w-3 fill-current" />
                    <span className="text-sm font-bold">{hotel.rating}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-coal-500 dark:text-cream-100/40 text-sm">
                  <MapPin className="h-4 w-4" />
                  <span>{hotel.distance} from Hotel New Sunder</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
