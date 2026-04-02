import { Navbar } from "@/components/Navbar"
import { Hero } from "@/components/Hero"
import { About } from "@/components/About"
import { Rooms } from "@/components/Rooms"
import { Amenities } from "@/components/Amenities"
import { Reviews } from "@/components/Reviews"
import { Pricing } from "@/components/Pricing"
import { Contact } from "@/components/Contact"
import { Footer } from "@/components/Footer"
import { BookingForm } from "@/components/BookingForm"
import { NearbyHotels } from "@/components/NearbyHotels"

export default function Home() {
  return (
    <main className="min-h-screen relative">
      <Navbar />
      <Hero />
      <About />
      <Rooms />
      <Amenities />
      <Reviews />
      <NearbyHotels />
      <Pricing />
      <section id="booking" className="py-24 bg-white dark:bg-coal-800">
        <div className="max-w-4xl mx-auto px-4">
          <BookingForm />
        </div>
      </section>
      <Contact />
      <Footer />
    </main>
  );
}
