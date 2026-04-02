"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { Calendar, Users, Send, CheckCircle2, ChevronRight } from "lucide-react"

export function BookingForm({ room }: { room?: any }) {
  const [isSubmitted, setIsSubmitted] = React.useState(false)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)
    const data = {
      roomId: room?.id || "640a1b2c3d4e5f6g7h8i9j0k", // Mock or selected room ID
      userName: formData.get("name"),
      userEmail: formData.get("email"),
      userPhone: formData.get("phone"),
      checkIn: formData.get("checkIn"),
      checkOut: formData.get("checkOut"),
      guests: Number(formData.get("guests")),
      totalPrice: room?.price || 2087,
    }

    try {
      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      })

      if (response.ok) {
        setIsSubmitted(true)
        setTimeout(() => setIsSubmitted(false), 5000)
        e.currentTarget.reset()
      }
    } catch (error) {
      console.error("Booking error:", error)
    }
  }

  return (
    <div className="bg-white dark:bg-coal-800 p-8 md:p-12 rounded-[2.5rem] border border-gold-500/10 shadow-2xl relative overflow-hidden">
      <h3 className="text-2xl font-serif font-bold text-coal-900 dark:text-cream-50 mb-4">
        {room ? `Reserve ${room.title}` : "Reserve Your Stay"}
      </h3>
      <p className="text-coal-500 dark:text-cream-100/40 mb-8 font-medium">Book directly to get the best price guaranteed.</p>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <BookingInput label="Full Name" name="name" type="text" placeholder="John Doe" />
          <BookingInput label="Email ID" name="email" type="email" placeholder="john@example.com" />
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <BookingInput label="Check In" name="checkIn" type="date" icon={<Calendar className="h-4 w-4" />} />
          <BookingInput label="Check Out" name="checkOut" type="date" icon={<Calendar className="h-4 w-4" />} />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <BookingInput label="Mobile" name="phone" type="tel" placeholder="+91 98765 43210" />
          <div className="space-y-2">
            <label className="text-[10px] font-bold text-gold-600 uppercase tracking-widest ml-1">Guests</label>
            <div className="relative">
              <Users className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-gold-500" />
              <select name="guests" className="w-full pl-12 pr-6 py-4 rounded-full bg-cream-50 dark:bg-coal-900 border border-gold-500/10 focus:border-gold-500/50 outline-none text-coal-900 dark:text-white transition-all appearance-none cursor-pointer">
                <option value="1">1 Guest</option>
                <option value="2">2 Guests</option>
                <option value="3">3 Guests</option>
                <option value="4">4 Guests</option>
              </select>
            </div>
          </div>
        </div>

        <button 
          type="submit"
          disabled={isSubmitted}
          className="w-full h-16 bg-gold-500 hover:bg-gold-600 text-white rounded-2xl font-bold text-lg shadow-xl shadow-gold-500/30 transition-all flex items-center justify-center gap-3 disabled:bg-green-500 group"
        >
          {isSubmitted ? (
            <>
              <CheckCircle2 className="h-6 w-6" />
              Booking Successful
            </>
          ) : (
            <>
              Confirm Reservation <ChevronRight className="h-5 w-5" />
            </>
          )}
        </button>
      </form>
    </div>
  )
}

function BookingInput({ label, name, type, placeholder, icon }: { label: string, name: string, type: string, placeholder?: string, icon?: React.ReactNode }) {
  return (
    <div className="space-y-2">
      <label className="text-[10px] font-bold text-gold-600 uppercase tracking-widest ml-1">{label}</label>
      <div className="relative">
        {icon && <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gold-500">{icon}</div>}
        <input 
          name={name}
          type={type}
          placeholder={placeholder}
          required
          className={`w-full ${icon ? "pl-12" : "pl-6"} pr-6 py-4 rounded-full bg-cream-50 dark:bg-coal-900 border border-gold-500/10 focus:border-gold-500/50 outline-none text-coal-900 dark:text-white transition-all placeholder:text-coal-400 dark:placeholder:text-cream-100/20`}
        />
      </div>
    </div>
  )
}
