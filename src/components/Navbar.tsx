"use client"

import * as React from "react"
import Link from "next/link"
import { motion, useScroll } from "framer-motion"
import { cn } from "@/lib/utils"
import { ThemeToggle } from "./ThemeToggle"
import { Menu, X, Hotel } from "lucide-react"

const navLinks = [
  { name: "Home",      href: "#hero" },
  { name: "Rooms",     href: "#rooms" },
  { name: "About",     href: "#about" },
  { name: "Amenities", href: "#amenities" },
  { name: "Location",  href: "#location" },
]

export function Navbar() {
  const [isOpen, setIsOpen] = React.useState(false)
  const [isScrolled, setIsScrolled] = React.useState(false)
  const { scrollY } = useScroll()

  React.useEffect(() => {
    const unsubscribe = scrollY.on("change", (v) => {
      setIsScrolled(v > 50)
    })
    return unsubscribe
  }, [scrollY])

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
        isScrolled
          ? "bg-cream-50/90 dark:bg-coal-900/95 backdrop-blur-lg border-b border-gold-500/20 shadow-sm shadow-gold-500/5"
          : "bg-transparent"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="p-2 bg-gold-500 rounded-lg group-hover:bg-gold-600 transition-colors shadow-md shadow-gold-500/30">
              <Hotel className="h-6 w-6 text-white" />
            </div>
            <div className="flex flex-col">
              <span className={cn(
                "text-xl font-serif font-bold tracking-tight leading-none transition-colors",
                isScrolled
                  ? "text-coal-900 dark:text-cream-50"
                  : "text-white drop-shadow-md"
              )}>
                Hotel New Sunder
              </span>
              <span className="text-[10px] uppercase tracking-[0.2em] text-gold-500 font-bold">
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
                className={cn(
                  "text-sm font-medium transition-colors hover:text-gold-500",
                  isScrolled
                    ? "text-coal-700 dark:text-cream-100"
                    : "text-white/90 drop-shadow"
                )}
              >
                {link.name}
              </Link>
            ))}
            <div className={cn(
              "h-4 w-px",
              isScrolled ? "bg-gold-300 dark:bg-coal-700" : "bg-white/30"
            )} />
            <ThemeToggle />
            <Link
              href="#booking"
              className="px-6 py-2.5 bg-gold-500 hover:bg-gold-600 text-white rounded-full text-sm font-bold shadow-lg shadow-gold-500/20 hover:shadow-gold-600/30 transition-all hover:-translate-y-0.5 active:translate-y-0"
            >
              Book Now
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-3">
            <ThemeToggle />
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={cn(
                "p-2 rounded-lg transition-colors",
                isScrolled
                  ? "text-coal-900 dark:text-cream-50 hover:bg-gold-500/10"
                  : "text-white hover:bg-white/10"
              )}
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="md:hidden bg-cream-50 dark:bg-coal-900 border-b border-gold-500/20 px-4 pt-2 pb-6 flex flex-col gap-4 shadow-xl"
        >
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="text-lg font-medium text-coal-900 dark:text-cream-50 hover:text-gold-600 dark:hover:text-gold-400 transition-colors py-1"
            >
              {link.name}
            </Link>
          ))}
          <Link
            href="#booking"
            onClick={() => setIsOpen(false)}
            className="mt-2 w-full py-4 bg-gold-500 hover:bg-gold-600 text-white text-center rounded-xl font-bold shadow-lg shadow-gold-500/20 transition-all"
          >
            Book Now
          </Link>
        </motion.div>
      )}
    </nav>
  )
}
