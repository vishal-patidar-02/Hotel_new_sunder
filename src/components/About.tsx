"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { MapPin, Train, Building2, School } from "lucide-react"

const highlights = [
  {
    icon: <Train className="h-6 w-6" />,
    title: "7 Mins from Railway Station",
    description: "Perfectly located for travelers arriving by train.",
  },
  {
    icon: <School className="h-6 w-6" />,
    title: "Near Devi Ahilya University",
    description: "Close to academic and cultural hubs of Indore.",
  },
  {
    icon: <Building2 className="h-6 w-6" />,
    title: "2km from Gandhi Hall",
    description: "Explore the historic heart of the city within minutes.",
  },
  {
    icon: <MapPin className="h-6 w-6" />,
    title: "Tukoganj Road Location",
    description: "Situated in one of Indore's most accessible areas.",
  },
]

export function About() {
  return (
    <section id="about" className="py-24 bg-cream-50 dark:bg-coal-900 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          {/* Image Side */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex-1 relative"
          >
            <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=2070&auto=format&fit=crop" 
                alt="Hotel Interior" 
                className="w-full h-[500px] object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 w-64 h-64 bg-gold-500/10 rounded-full blur-3xl z-0" />
            <div className="absolute -top-6 -left-6 w-48 h-48 bg-gold-500/20 rounded-full blur-3xl z-0" />
          </motion.div>

          {/* Text Side */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex-1"
          >
            <h2 className="text-sm uppercase tracking-[0.3em] text-gold-600 font-bold mb-4">
              Our Story
            </h2>
            <h3 className="text-4xl md:text-5xl font-serif font-bold text-coal-900 dark:text-cream-50 mb-6 leading-tight">
              Comfort Stay in the <span className="italic text-gold-500">Heart of Indore</span>
            </h3>
            <p className="text-lg text-coal-700 dark:text-cream-100/70 mb-10 leading-relaxed font-light">
              Hotel New Sunder provides a premium "home away from home" experience for travelers seeking comfort and convenience. Whether you're here for business at Devi Ahilya University or leisure near Gandhi Hall, our budget-friendly premium services ensure a memorable stay.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {highlights.map((item, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex gap-4 group"
                >
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-white dark:bg-coal-800 shadow-sm flex items-center justify-center text-gold-500 group-hover:bg-gold-500 group-hover:text-white transition-all duration-300">
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="text-coal-900 dark:text-cream-50 font-bold mb-1">{item.title}</h4>
                    <p className="text-sm text-coal-600 dark:text-cream-100/50 leading-snug">{item.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
