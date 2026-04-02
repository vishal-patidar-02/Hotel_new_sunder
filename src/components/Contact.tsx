"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { MapPin, Phone, Mail, Send, CheckCircle2, Navigation } from "lucide-react"

export function Contact() {
  const [isSubmitted, setIsSubmitted] = React.useState(false)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)
    const data = {
      name: formData.get("name"),
      email: formData.get("email"),
      phone: formData.get("phone"),
      message: formData.get("message"),
    }

    try {
      const response = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      })

      if (response.ok) {
        setIsSubmitted(true)
        setTimeout(() => setIsSubmitted(false), 5000)
        e.currentTarget.reset()
      } else {
        const result = await response.json().catch(() => ({}))
        console.error("Inquiry submission failed:", result)
      }
    } catch (error) {
      console.error("Submission error:", error)
    }
  }

  return (
    <section id="location" className="py-24 bg-white dark:bg-coal-800 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-16 lg:items-start">

          {/* Location Info & Map View */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:w-1/2"
          >
            <h2 className="text-sm uppercase tracking-[0.3em] text-gold-600 dark:text-gold-400 font-bold mb-4">
              Get in Touch
            </h2>
            <h3 className="text-4xl md:text-5xl font-serif font-bold text-coal-900 dark:text-cream-50 mb-8 leading-tight">
              Visit Us <span className="italic text-gold-500">at the Heart of Indore</span>
            </h3>

            <p className="text-lg text-coal-600 dark:text-cream-200 mb-12 font-light leading-relaxed">
              We're conveniently located near the Indore Railway Station, making us the perfect choice for both business and leisure travelers.
            </p>

            <div className="space-y-8 mb-12">
              <LinkItem
                icon={<MapPin className="h-6 w-6" />}
                title="Address"
                detail="Tukoganj Road, Opp. Gandhi Hall, Indore, Madhya Pradesh 452001"
              />
              <LinkItem
                icon={<Phone className="h-6 w-6" />}
                title="Call Us"
                detail="+91 98765 43210 / +91 731 1234567"
              />
              <LinkItem
                icon={<Mail className="h-6 w-6" />}
                title="Email Us"
                detail="booking@hotelnewsunder.com"
              />
            </div>

            {/* Map Placeholder */}
            <div className="relative h-[350px] w-full rounded-[3rem] overflow-hidden border border-gold-500/20 shadow-2xl shadow-gold-500/10 group">
              <div
                className="absolute inset-0 bg-cover bg-center grayscale group-hover:grayscale-0 transition-all duration-700 opacity-70 group-hover:opacity-100"
                style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=1200&auto=format&fit=crop")' }}
              />
              <div className="absolute inset-0 bg-gradient-to-br from-gold-500/20 to-coal-900/30 mix-blend-multiply" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="p-5 bg-white dark:bg-coal-900 rounded-2xl shadow-xl border border-gold-500/20 text-center scale-100 group-hover:scale-110 transition-transform duration-500">
                  <div className="p-3 bg-gold-500 rounded-xl text-white inline-block mb-3">
                    <Navigation className="h-6 w-6" />
                  </div>
                  <h4 className="text-lg font-bold text-coal-900 dark:text-cream-50">Hotel New Sunder</h4>
                  <p className="text-xs text-gold-600 dark:text-gold-400 font-bold uppercase tracking-widest mt-1">7 mins from station</p>
                </div>
              </div>
              <a
                href="https://goo.gl/maps/placeholder"
                target="_blank"
                className="absolute bottom-6 left-1/2 -translate-x-1/2 px-6 py-2.5 bg-coal-900/90 text-white rounded-full text-xs font-bold tracking-widest uppercase hover:bg-gold-500 transition-colors"
                rel="noreferrer"
              >
                Open in Google Maps
              </a>
            </div>
          </motion.div>

          {/* Inquiry Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:w-1/2"
          >
            <div className="bg-cream-50 dark:bg-coal-900 p-10 md:p-12 rounded-[3rem] border border-gold-500/20 dark:border-gold-700/20 shadow-2xl shadow-gold-500/5 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gold-500/10 blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />

              <h3 className="text-3xl font-serif font-bold text-coal-900 dark:text-cream-50 mb-3">
                Drop a <span className="italic text-gold-500">Query</span>
              </h3>
              <p className="text-coal-500 dark:text-cream-200 mb-10 font-medium text-sm">
                Have questions? We'll get back to you within 24 hours.
              </p>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <InputGroup label="Full Name" name="name" type="text" placeholder="John Doe" />
                  <InputGroup label="Email ID" name="email" type="email" placeholder="john@example.com" />
                </div>
                <InputGroup label="Mobile Number" name="phone" type="tel" placeholder="+91 98765 43210" />

                <div className="space-y-2">
                  <label className="block text-xs font-bold text-gold-600 dark:text-gold-400 uppercase tracking-widest ml-1">
                    Message
                  </label>
                  <textarea
                    rows={5}
                    name="message"
                    placeholder="Tell us about your requirements..."
                    className="w-full px-6 py-4 rounded-3xl bg-white dark:bg-coal-800 border border-gold-500/20 dark:border-gold-700/30 focus:border-gold-500 dark:focus:border-gold-400 outline-none text-coal-900 dark:text-cream-100 placeholder:text-coal-400 dark:placeholder:text-coal-500 transition-all resize-none font-medium"
                    required
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitted}
                  className="w-full h-14 bg-gold-500 hover:bg-gold-600 text-white rounded-3xl font-bold text-base shadow-xl shadow-gold-500/30 transition-all flex items-center justify-center gap-3 disabled:bg-sage-500 disabled:shadow-none hover:-translate-y-0.5 active:translate-y-0 group"
                >
                  {isSubmitted ? (
                    <>
                      <CheckCircle2 className="h-5 w-5 animate-bounce" />
                      Inquiry Sent!
                    </>
                  ) : (
                    <>
                      <Send className="h-5 w-5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                      Send Inquiry
                    </>
                  )}
                </button>
              </form>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  )
}

function LinkItem({ icon, title, detail }: { icon: React.ReactNode; title: string; detail: string }) {
  return (
    <div className="flex gap-5 group">
      <div className="w-14 h-14 rounded-2xl bg-gold-500/10 flex items-center justify-center text-gold-500 group-hover:bg-gold-500 group-hover:text-white transition-all duration-300 flex-shrink-0">
        {icon}
      </div>
      <div>
        <h4 className="text-xs font-bold text-gold-600 dark:text-gold-400 uppercase tracking-widest mb-1">{title}</h4>
        <p className="text-lg font-bold text-coal-900 dark:text-cream-50 leading-snug">{detail}</p>
      </div>
    </div>
  )
}

function InputGroup({ label, name, type, placeholder }: { label: string; name: string; type: string; placeholder: string }) {
  return (
    <div className="space-y-2">
      <label className="block text-xs font-bold text-gold-600 dark:text-gold-400 uppercase tracking-widest ml-1">
        {label}
      </label>
      <input
        type={type}
        placeholder={placeholder}
        name={name}
        className="w-full px-6 py-4 rounded-full bg-white dark:bg-coal-800 border border-gold-500/20 dark:border-gold-700/30 focus:border-gold-500 dark:focus:border-gold-400 outline-none text-coal-900 dark:text-cream-100 placeholder:text-coal-400 dark:placeholder:text-coal-500 transition-all font-medium"
        required
      />
    </div>
  )
}
