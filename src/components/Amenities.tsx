"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { Wifi, Wind, ShoppingBag, Car, LucideWaves, Coffee, PhoneCall, ShieldCheck, Clock } from "lucide-react"

const amenities = [
  { icon: <Wifi />, name: "High-Speed WiFi", description: "Complimentary access throughout the hotel." },
  { icon: <Wind />, name: "Air Conditioning", description: "Climate-controlled rooms for your comfort." },
  { icon: <Car />, name: "Free Parking", description: "Secure on-site parking for all our guests." },
  { icon: <ShoppingBag />, name: "Laundry Service", description: "Professional same-day laundry facilities." },
  { icon: <LucideWaves />, name: "Swimming Pool", description: "Relax and rejuvenate in our clean pool area." },
  { icon: <Coffee />, name: "Morning Tea/Coffee", description: "Fresh beverages delivered right to your room." },
  { icon: <PhoneCall />, name: "24/7 Room Service", description: "Always here to cater to your every need." },
  { icon: <ShieldCheck />, name: "Secure Stay", description: "Round-the-clock CCTV and staff security." },
  { icon: <Clock />, name: "7 Min. from Station", description: "Strategically located for convenient transit." },
]

export function Amenities() {
  return (
    <section id="amenities" className="py-24 bg-cream-50 dark:bg-coal-900 border-y border-gold-500/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row justify-between items-end mb-16 gap-8">
          <div className="max-w-2xl text-left">
            <motion.h2 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-sm uppercase tracking-[0.3em] text-gold-600 font-bold mb-4"
            >
              Our Facilities
            </motion.h2>
            <motion.h3 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-5xl font-serif font-bold text-coal-900 dark:text-cream-50"
            >
              Thoughtful <span className="italic text-gold-500">Amenities</span> for Your Comfort
            </motion.h3>
          </div>
          <motion.p 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-lg text-coal-600 dark:text-cream-100/60 max-w-sm mb-2"
          >
            We've carefully selected every service to ensure your stay at Hotel New Sunder is as seamless and luxurious as possible.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {amenities.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ y: -5, backgroundColor: "rgba(212, 175, 55, 0.05)" }}
              className="p-8 bg-white dark:bg-coal-800 rounded-3xl border border-gold-500/5 group transition-all duration-300"
            >
              <div className="w-14 h-14 rounded-2xl bg-gold-500/10 flex items-center justify-center text-gold-600 group-hover:bg-gold-500 group-hover:text-white transition-all duration-500 mb-6">
                {React.cloneElement(item.icon as React.ReactElement, { className: "h-7 w-7" })}
              </div>
              <h4 className="text-xl font-bold text-coal-900 dark:text-cream-50 mb-3 group-hover:text-gold-600 transition-colors">{item.name}</h4>
              <p className="text-coal-600 dark:text-cream-100/50 leading-relaxed">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
