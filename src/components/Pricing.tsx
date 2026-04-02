"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { Check, Info, TrendingDown, Hotel } from "lucide-react"

const platforms = [
  {
    name: "Official Site",
    price: 2087,
    highlight: "Best Deal",
    features: [
      "No Booking Fees",
      "Early Check-in (Subject to availability)",
      "Free Cancellation",
      "Complimentary Tea/Coffee"
    ],
    cta: "Book Direct",
    popular: true
  },
  {
    name: "MakeMyTrip",
    price: 2450,
    highlight: "Standard Rate",
    features: [
      "Standard Booking",
      "Standard Check-in",
      "Cancellation charges apply",
      "No extras included"
    ],
    cta: "View on MMT",
    popular: false
  }
]

export function Pricing() {
  return (
    <section id="pricing" className="py-24 bg-cream-50 dark:bg-coal-900 overflow-hidden relative">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gold-500/5 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-gold-500/5 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/2" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm uppercase tracking-[0.3em] text-gold-600 font-bold mb-4"
          >
            Pricing & Booking
          </motion.h2>
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-serif font-bold text-coal-900 dark:text-cream-50 mb-6"
          >
            Exclusive <span className="italic text-gold-500">Offers & Rates</span>
          </motion.h3>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-coal-600 dark:text-cream-100/60 max-w-2xl mx-auto"
          >
            We guarantee the lowest prices when you book directly with us. Save more and enjoy premium perks.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-5xl mx-auto">
          {platforms.map((platform, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`relative p-10 rounded-[3rem] border transition-all duration-500 ${
                platform.popular 
                ? "bg-white dark:bg-coal-800 border-gold-500/30 shadow-2xl shadow-gold-500/10 scale-105 z-10" 
                : "bg-cream-100 dark:bg-coal-900 border-gold-500/10 opacity-80"
              }`}
            >
              {platform.popular && (
                <div className="absolute -top-5 left-1/2 -translate-x-1/2 px-6 py-2 bg-gold-500 text-white text-sm font-bold rounded-full shadow-lg shadow-gold-500/30 flex items-center gap-2">
                  <TrendingDown className="h-4 w-4" /> Best Value Guaranteed
                </div>
              )}

              <div className="flex justify-between items-start mb-10">
                <div>
                  <h4 className={`text-2xl font-serif font-bold mb-2 ${platform.popular ? "text-coal-900 dark:text-white" : "text-coal-700 dark:text-cream-50"}`}>
                    {platform.name}
                  </h4>
                  <p className="text-sm font-bold text-gold-600 dark:text-gold-500 uppercase tracking-widest">
                    {platform.highlight}
                  </p>
                </div>
                {platform.popular ? (
                  <div className="p-3 bg-gold-500/10 rounded-2xl text-gold-600">
                    <Hotel className="h-8 w-8" />
                  </div>
                ) : (
                  <div className="p-3 bg-coal-500/10 rounded-2xl text-coal-400">
                    <Info className="h-8 w-8" />
                  </div>
                )}
              </div>

              <div className="mb-10">
                <div className="flex items-baseline gap-2">
                  <span className={`text-6xl font-serif font-bold ${platform.popular ? "text-coal-900 dark:text-white" : "text-coal-500 dark:text-cream-50/50"}`}>
                    ₹{platform.price}
                  </span>
                  <span className="text-lg text-coal-500 dark:text-cream-100/30 font-medium">/ night</span>
                </div>
                {platform.popular && (
                  <p className="mt-3 text-green-600 font-bold flex items-center gap-1.5 text-sm">
                    <Check className="h-4 w-4" /> Save ₹{platforms[1].price - platforms[0].price} on direct booking
                  </p>
                )}
              </div>

              <div className="space-y-4 mb-12">
                {platform.features.map((feature, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className={`flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center ${platform.popular ? "bg-gold-500 text-white" : "bg-coal-200 text-coal-400 dark:bg-coal-700"}`}>
                      <Check className="h-3.5 w-3.5" />
                    </div>
                    <span className={`text-sm font-medium ${platform.popular ? "text-coal-800 dark:text-cream-100" : "text-coal-500 dark:text-cream-100/40"}`}>
                      {feature}
                    </span>
                  </div>
                ))}
              </div>

              <button className={`w-full py-5 rounded-2xl font-bold text-lg transition-all duration-300 ${
                platform.popular 
                ? "bg-gold-500 text-white shadow-xl shadow-gold-500/30 hover:bg-gold-600 hover:shadow-gold-600/40 active:scale-95" 
                : "border-2 border-gold-500/20 text-gold-600 hover:border-gold-500/50"
              }`}>
                {platform.cta}
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
