"use client"

import * as React from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Wifi, Wind, LucideWaves, ShoppingBag, X, ChevronRight, Check } from "lucide-react"

const rooms = [
  {
    id: 1,
    title: "Deluxe AC Room",
    price: 2087,
    image: "https://images.unsplash.com/photo-1611892440534-4a802f16782d?q=80&w=2070&auto=format&fit=crop",
    features: ["King Size Bed", "Air Conditioning", "Free WiFi", "City View"],
    amenities: [
      { icon: <Wifi className="h-4 w-4" />, name: "Free WiFi" },
      { icon: <Wind className="h-4 w-4" />, name: "AC" },
      { icon: <ShoppingBag className="h-4 w-4" />, name: "Laundry" },
    ]
  },
  {
    id: 2,
    title: "Premium Twin Room",
    price: 2499,
    image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?q=80&w=1974&auto=format&fit=crop",
    features: ["Twin Beds", "Air Conditioning", "Free WiFi", "Garden View"],
    amenities: [
      { icon: <Wifi className="h-4 w-4" />, name: "Free WiFi" },
      { icon: <Wind className="h-4 w-4" />, name: "AC" },
      { icon: <LucideWaves className="h-4 w-4" />, name: "Pool Access" },
    ]
  },
  {
    id: 3,
    title: "Executive Suite",
    price: 3500,
    image: "https://images.unsplash.com/photo-1591088398332-8a77d399fe65?q=80&w=1974&auto=format&fit=crop",
    features: ["Living Area", "Mini Bar", "Premium AC", "24/7 Room Service"],
    amenities: [
      { icon: <Wifi className="h-4 w-4" />, name: "Free WiFi" },
      { icon: <Wind className="h-4 w-4" />, name: "Climate Control" },
      { icon: <ShoppingBag className="h-4 w-4" />, name: "Laundry" },
    ]
  }
]

export function Rooms() {
  const [selectedRoom, setSelectedRoom] = React.useState<typeof rooms[0] | null>(null)

  return (
    <section id="rooms" className="py-24 bg-white dark:bg-coal-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm uppercase tracking-[0.3em] text-gold-600 font-bold mb-4"
          >
            Luxury Accommodation
          </motion.h2>
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-serif font-bold text-coal-900 dark:text-cream-50"
          >
            Our Premium <span className="italic text-gold-500">Rooms & Suites</span>
          </motion.h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {rooms.map((room, index) => (
            <motion.div
              key={room.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="group bg-cream-50 dark:bg-coal-900 rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 border border-gold-500/10"
            >
              {/* Image Container */}
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={room.image} 
                  alt={room.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute top-4 left-4">
                  <span className="px-4 py-1 bg-gold-500 text-white text-xs font-bold rounded-full shadow-lg">
                    Best Seller
                  </span>
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-coal-900/80 to-transparent">
                  <p className="text-white font-medium">Starting from</p>
                  <p className="text-2xl font-bold text-gold-400">₹{room.price}<span className="text-sm font-normal text-white/70"> / night</span></p>
                </div>
              </div>

              {/* Content */}
              <div className="p-8">
                <h4 className="text-2xl font-serif font-bold text-coal-900 dark:text-cream-50 mb-4">{room.title}</h4>
                
                <div className="flex flex-wrap gap-4 mb-6">
                  {room.amenities.map((amenity, i) => (
                    <div key={i} className="flex items-center gap-2 text-sm text-coal-600 dark:text-cream-100/60 font-medium">
                      <div className="text-gold-500">{amenity.icon}</div>
                      <span>{amenity.name}</span>
                    </div>
                  ))}
                </div>

                <button 
                  onClick={() => setSelectedRoom(room)}
                  className="w-full py-4 border border-gold-500/30 text-gold-600 dark:text-gold-500 font-bold rounded-xl hover:bg-gold-500 hover:text-white transition-all flex items-center justify-center gap-2"
                >
                  View Details <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Room Modal */}
      <AnimatePresence>
        {selectedRoom && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedRoom(null)}
              className="absolute inset-0 bg-coal-900/80 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-4xl bg-cream-50 dark:bg-coal-900 rounded-[2.5rem] overflow-hidden shadow-2xl z-10"
            >
              <button 
                onClick={() => setSelectedRoom(null)}
                className="absolute top-6 right-6 p-2 bg-white/20 hover:bg-white/40 dark:bg-coal-800 rounded-full transition-colors z-20 group"
              >
                <X className="h-6 w-6 text-coal-900 dark:text-cream-50 group-hover:scale-110 transition-transform" />
              </button>

              <div className="flex flex-col lg:flex-row h-full">
                {/* Modal Gallery */}
                <div className="lg:w-1/2 h-64 lg:h-auto border-r border-gold-500/20">
                  <img 
                    src={selectedRoom.image} 
                    alt={selectedRoom.title} 
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Modal Content */}
                <div className="lg:w-1/2 p-8 lg:p-12">
                  <h3 className="text-sm uppercase tracking-widest text-gold-600 font-bold mb-4">Room Detail</h3>
                  <h2 className="text-4xl font-serif font-bold text-coal-900 dark:text-cream-50 mb-6">{selectedRoom.title}</h2>
                  
                  <div className="space-y-6 mb-10">
                    <p className="text-coal-700 dark:text-cream-100/70 leading-relaxed font-light">
                      Experience unparalleled luxury in our {selectedRoom.title}. Designed with sophisticated aesthetics and equipped with modern amenities to ensure your stay in Indore is nothing short of extraordinary.
                    </p>

                    <div className="grid grid-cols-2 gap-4">
                      {selectedRoom.features.map((feature, i) => (
                        <div key={i} className="flex items-center gap-3 text-coal-700 dark:text-cream-50">
                          <div className="w-5 h-5 rounded-full bg-gold-500/20 flex items-center justify-center text-gold-600">
                            <Check className="h-3 w-3" />
                          </div>
                          <span className="text-sm font-medium">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-8 border-t border-gold-500/20">
                    <div>
                      <p className="text-sm text-coal-500 dark:text-cream-100/40 uppercase font-bold tracking-widest">Rate</p>
                      <p className="text-3xl font-bold text-coal-900 dark:text-cream-50">₹{selectedRoom.price}<span className="text-lg font-normal">/night</span></p>
                    </div>
                    <Link 
                      href="#booking"
                      onClick={() => setSelectedRoom(null)}
                      className="px-8 py-4 bg-gold-500 hover:bg-gold-600 text-white rounded-2xl font-bold shadow-xl shadow-gold-500/30 transition-all hover:-translate-y-1"
                    >
                      Book Now
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  )
}

import Link from "next/link"
