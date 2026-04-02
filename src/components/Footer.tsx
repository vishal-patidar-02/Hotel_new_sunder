"use client"

import * as React from "react"
import Link from "next/link"
import { Hotel, Facebook, Instagram, Twitter, Mail, Phone, MapPin, ArrowUp } from "lucide-react"

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <footer className="relative bg-coal-900 pt-24 pb-12 overflow-hidden text-cream-50">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-gold-500/20 via-gold-500 to-gold-500/20" />
      <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-gold-500/5 rounded-full blur-[100px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          
          {/* Brand Column */}
          <div className="space-y-8">
            <Link href="/" className="flex items-center gap-3">
              <div className="p-2.5 bg-gold-500 rounded-xl">
                <Hotel className="h-7 w-7 text-white" />
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-serif font-bold tracking-tight leading-none">Hotel New Sunder</span>
                <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-gold-500 mt-1">Indore, India</span>
              </div>
            </Link>
            <p className="text-cream-100/60 font-light leading-relaxed">
              Redefining budget stays with premium hospitality and modern comfort. Your gateway to exploring the vibrant city of Indore.
            </p>
            <div className="flex gap-4">
              <SocialLink icon={<Facebook className="h-5 w-5" />} />
              <SocialLink icon={<Instagram className="h-5 w-5" />} />
              <SocialLink icon={<Twitter className="h-5 w-5" />} />
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xl font-serif font-bold mb-8 flex items-center gap-3 italic">
              <span className="w-8 h-[1px] bg-gold-500" /> Quick Links
            </h4>
            <ul className="space-y-4">
              <FooterLink href="#hero">Home</FooterLink>
              <FooterLink href="#about">About Us</FooterLink>
              <FooterLink href="#rooms">Our Rooms</FooterLink>
              <FooterLink href="#amenities">Amenities</FooterLink>
              <FooterLink href="#reviews">Testimonials</FooterLink>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-xl font-serif font-bold mb-8 flex items-center gap-3 italic">
              <span className="w-8 h-[1px] bg-gold-500" /> Contact Info
            </h4>
            <ul className="space-y-6">
              <li className="flex gap-4 group">
                <MapPin className="h-6 w-6 text-gold-500 mt-1 group-hover:scale-110 transition-transform" />
                <span className="text-cream-100/60 font-light text-sm">Tukoganj Road, Opposite Gandhi Hall, Indore (M.P.)</span>
              </li>
              <li className="flex gap-4 group">
                <Phone className="h-6 w-6 text-gold-500 mt-1 group-hover:scale-110 transition-transform" />
                <span className="text-cream-100/60 font-light text-sm">+91 98765 43210</span>
              </li>
              <li className="flex gap-4 group">
                <Mail className="h-6 w-6 text-gold-500 mt-1 group-hover:scale-110 transition-transform" />
                <span className="text-cream-100/60 font-light text-sm">booking@hotelnewsunder.com</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-xl font-serif font-bold mb-8 flex items-center gap-3 italic">
              <span className="w-8 h-[1px] bg-gold-500" /> Stay Updated
            </h4>
            <p className="text-cream-100/60 font-light text-sm mb-6">Subscribe for exclusive offers and updates.</p>
            <div className="flex gap-2">
              <input 
                type="email" 
                placeholder="Your email" 
                className="bg-white/5 border border-white/10 px-4 py-3 rounded-xl flex-1 outline-none focus:border-gold-500 transition-all text-sm"
              />
              <button className="p-3 bg-gold-500 hover:bg-gold-600 text-white rounded-xl transition-all shadow-lg shadow-gold-500/20">
                <ArrowUp className="h-5 w-5" />
              </button>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
          <p className="text-cream-100/30 text-xs tracking-widest font-bold uppercase">
            © 2024 Hotel New Sunder. All Rights Reserved.
          </p>
          <div className="flex gap-8 text-[10px] uppercase tracking-[0.2em] font-medium text-cream-100/30">
            <Link href="#" className="hover:text-gold-500 transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-gold-500 transition-colors">Terms of Service</Link>
          </div>
          <button 
            onClick={scrollToTop}
            className="group flex flex-col items-center gap-1.5"
          >
            <div className="p-2 border border-gold-500/30 rounded-full group-hover:border-gold-500 group-hover:bg-gold-500/10 transition-all">
              <ArrowUp className="h-4 w-4 text-gold-500" />
            </div>
            <span className="text-[8px] uppercase tracking-widest text-gold-500 font-bold">Top</span>
          </button>
        </div>
      </div>
    </footer>
  )
}

function SocialLink({ icon }: { icon: React.ReactNode }) {
  return (
    <Link href="#" className="p-3 bg-white/5 hover:bg-gold-500 rounded-xl transition-all duration-300">
      {icon}
    </Link>
  )
}

function FooterLink({ href, children }: { href: string, children: React.ReactNode }) {
  return (
    <li>
      <Link href={href} className="text-cream-100/60 hover:text-gold-500 transition-colors flex items-center gap-2 group text-sm font-medium">
        <span className="w-1 h-1 bg-gold-500 rounded-full scale-0 group-hover:scale-100 transition-transform" />
        {children}
      </Link>
    </li>
  )
}
