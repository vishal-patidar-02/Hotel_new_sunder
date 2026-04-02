"use client"

import * as React from "react"
import Link from "next/link"
import { motion, useScroll, useTransform } from "framer-motion"
import { cn } from "@/lib/utils"
import { ThemeToggle } from "./ThemeToggle"
import { Menu, X, Hotel } from "lucide-react"

const navLinks = [
  { name: "Home", href: "#hero" },
  { name: "Rooms", href: "#rooms" },
  { name: "About", href: "#about" },
  { name: "Amenities", href: "#amenities" },
  { name: "Location", href: "#location" },
]

export function Navbar() {
  const [isOpen, setIsOpen] = React.useState(false)
  const { scrollY } = useScroll()
  
  const backgroundColor = useTransform(
    scrollY,
    [0, 50],
    ["rgba(253, 251, 247, 0)", "rgba(253, 251, 247, 0.8)"]
  )
  
  const backdropBlur = useTransform(
    scrollY,
    [0, 50],
    ["blur(0px)", "blur(12px)"]
  )

  const borderBottom = useTransform(
    scrollY,
    [0, 50],
    ["1px solid rgba(212, 175, 55, 0)", "1px solid rgba(212, 175, 55, 0.2)"]
  )

  return (
    <motion.nav
      style={{
        backgroundColor,
        backdropFilter: backdropBlur,
        borderBottom,
      }}
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="p-2 bg-gold-500 rounded-lg group-hover:bg-gold-600 transition-colors">
              <Hotel className="h-6 w-6 text-white" />
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-serif font-bold tracking-tight text-coal-900 dark:text-cream-50 leading-none">
                Hotel New Sunder
              </span>
              <span className="text-[10px] uppercase tracking-[0.2em] text-gold-600 font-bold">
                Indore
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-coal-700 dark:text-cream-100 hover:text-gold-600 dark:hover:text-gold-500 transition-colors"
              >
                {link.name}
              </Link>
            ))}
            <div className="h-4 w-[1px] bg-gold-200 dark:bg-gold-800" />
            <ThemeToggle />
            <Link
              href="#booking"
              className="px-6 py-2.5 bg-gold-500 hover:bg-gold-600 text-white rounded-full text-sm font-bold shadow-lg shadow-gold-500/20 hover:shadow-gold-600/40 transition-all hover:-translate-y-0.5"
            >
              Book Now
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-4">
            <ThemeToggle />
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-coal-900 dark:text-cream-50"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="md:hidden bg-cream-50 dark:bg-coal-900 border-b border-gold-500/20 px-4 pt-2 pb-6 flex flex-col gap-4 shadow-xl"
        >
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="text-lg font-medium text-coal-900 dark:text-cream-50 hover:text-gold-600"
            >
              {link.name}
            </Link>
          ))}
          <Link
            href="#booking"
            onClick={() => setIsOpen(false)}
            className="mt-2 w-full py-4 bg-gold-500 text-white text-center rounded-xl font-bold shadow-lg shadow-gold-500/20"
          >
            Book Now
          </Link>
        </motion.div>
      )}
    </motion.nav>
  )
}
