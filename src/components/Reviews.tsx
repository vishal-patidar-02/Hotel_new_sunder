"use client"

import * as React from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react"

const reviews = [
  {
    id: 1,
    name: "Rahul Sharma",
    rating: 5,
    comment: "Excellent stay! The location is perfect, just 7 minutes from the station. The staff was incredibly helpful and the room was very clean and premium.",
    date: "March 2024"
  },
  {
    id: 2,
    name: "Priya Verma",
    rating: 4,
    comment: "Good budget-friendly hotel in the heart of Indore. The AC was working perfectly and the WiFi was fast. Recommended for solo travelers.",
    date: "February 2024"
  },
  {
    id: 3,
    name: "Amit Patel",
    rating: 3.6,
    comment: "Nice experience overall. The proximity to Devi Ahilya University was a big plus for my work trip. Clean rooms and decent service.",
    date: "January 2024"
  }
]

export function Reviews() {
  const [current, setCurrent] = React.useState(0)

  const next = () => setCurrent((prev) => (prev + 1) % reviews.length)
  const prev = () => setCurrent((prev) => (prev - 1 + reviews.length) % reviews.length)

  return (
    <section id="reviews" className="py-24 bg-white dark:bg-coal-800 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          {/* Rating Summary */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:w-1/3 text-left"
          >
            <h2 className="text-sm uppercase tracking-[0.3em] text-gold-600 font-bold mb-4">
              Guest Experiences
            </h2>
            <h3 className="text-4xl md:text-5xl font-serif font-bold text-coal-900 dark:text-cream-50 mb-8">
              What Our <span className="italic text-gold-500">Guests Say</span>
            </h3>
            
            <div className="bg-cream-50 dark:bg-coal-900 p-8 rounded-[2rem] border border-gold-500/10 shadow-xl">
              <div className="flex items-center gap-4 mb-6">
                <span className="text-6xl font-serif font-bold text-coal-900 dark:text-cream-50 leading-none">3.6</span>
                <div>
                  <div className="flex gap-1 text-gold-500 mb-1">
                    {[...Array(3)].map((_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}
                    <div className="relative">
                      <Star className="h-4 w-4 text-gold-500" />
                      <div className="absolute inset-0 overflow-hidden w-[60%]">
                        <Star className="h-4 w-4 fill-gold-500" />
                      </div>
                    </div>
                    <Star className="h-4 w-4 text-gold-500" />
                  </div>
                  <p className="text-sm text-coal-600 dark:text-cream-100/40 font-bold tracking-widest uppercase">1369 Reviews</p>
                </div>
              </div>
              
              <div className="space-y-3">
                {[5, 4, 3, 2, 1].map((rating) => (
                  <div key={rating} className="flex items-center gap-3">
                    <span className="text-xs font-bold text-coal-500 w-3">{rating}</span>
                    <div className="flex-1 h-1.5 bg-gold-500/10 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        whileInView={{ width: `${rating === 5 ? 40 : rating === 4 ? 30 : rating === 3 ? 20 : 5}%` }}
                        viewport={{ once: true }}
                        className="h-full bg-gold-500"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Review Carousel */}
          <div className="lg:w-2/3 relative">
            <div className="absolute -top-10 -left-10 text-gold-500/10">
              <Quote className="h-32 w-32" />
            </div>
            
            <div className="relative h-[400px] flex items-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="w-full bg-cream-50 dark:bg-coal-900 p-10 md:p-16 rounded-[3rem] shadow-2xl border border-gold-500/10"
                >
                  <div className="flex gap-1 text-gold-500 mb-6">
                    {[...Array(Math.floor(reviews[current].rating))].map((_, i) => (
                      <Star key={i} className="h-5 w-5 fill-current" />
                    ))}
                    {reviews[current].rating % 1 !== 0 && (
                      <div className="relative">
                        <Star className="h-5 w-5 text-gold-500" />
                        <div className="absolute inset-0 overflow-hidden w-[60%]">
                          <Star className="h-5 w-5 fill-gold-500" />
                        </div>
                      </div>
                    )}
                  </div>
                  
                  <p className="text-xl md:text-2xl text-coal-900 dark:text-cream-50 font-medium mb-8 leading-relaxed italic">
                    "{reviews[current].comment}"
                  </p>
                  
                  <div className="flex justify-between items-end">
                    <div>
                      <h4 className="text-lg font-bold text-coal-900 dark:text-cream-50">{reviews[current].name}</h4>
                      <p className="text-sm text-gold-600 font-medium mt-1 uppercase tracking-widest">{reviews[current].date}</p>
                    </div>
                    
                    <div className="flex gap-4">
                      <button 
                        onClick={prev}
                        className="p-4 rounded-full border border-gold-500/20 hover:bg-gold-500 hover:text-white transition-all text-gold-600"
                      >
                        <ChevronLeft className="h-6 w-6" />
                      </button>
                      <button 
                        onClick={next}
                        className="p-4 rounded-full border border-gold-500/20 hover:bg-gold-500 hover:text-white transition-all text-gold-600 shadow-lg shadow-gold-500/20"
                      >
                        <ChevronRight className="h-6 w-6" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
