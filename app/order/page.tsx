import Image from "next/image"
import Link from "next/link"
import { MapPin, Phone, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"
import { MobileNav } from "@/components/mobile-nav"
import { OrderExperience } from "@/components/order/order-experience"
import { RESTAURANT } from "@/lib/restaurant"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Order Online - Shahi Dera Restaurant",
  description:
    "Build your order from Shahi Dera's authentic Pakistani menu and send it straight to the kitchen over WhatsApp for pickup or delivery in Lakemba, Sydney.",
}

export default function OrderPage() {
  return (
    <div className="min-h-screen bg-black relative">
      {/* Background Image */}
      <div
        className="fixed inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url(/background.jpg)" }}
      />
      <div className="fixed inset-0 bg-black/60" />

      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-black/30 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="flex items-center space-x-3">
              <Image src="/logo.png" alt="Shahi Dera Restaurant" width={40} height={40} className="w-10 h-10" />
              <div>
                <h1 className="text-white font-bold text-lg">Shahi Dera</h1>
                <p className="text-[#00A63E] text-xs">Authentic Pakistani Cuisine</p>
              </div>
            </Link>

            <nav className="hidden md:flex items-center space-x-8">
              <Link href="/" className="text-white hover:text-[#00A63E] transition-colors">
                Home
              </Link>
              <Link href="/about" className="text-white hover:text-[#00A63E] transition-colors">
                About
              </Link>
              <Link href="/menu" className="text-white hover:text-[#00A63E] transition-colors">
                Menu
              </Link>
              <Link href="/order" className="text-[#00A63E] font-semibold">
                Order Online
              </Link>
              <Link href="/contact" className="text-white hover:text-[#00A63E] transition-colors">
                Contact
              </Link>
            </nav>

            <div className="flex items-center gap-4">
              <a
                href={RESTAURANT.phoneHref}
                className="hidden md:block bg-[#00A63E] text-white px-6 py-2 rounded-lg hover:bg-[#008a35] transition-all duration-200"
              >
                Call Us
              </a>
              <MobileNav />
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 pt-24 pb-16">
        <div className="px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 max-w-2xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-3">
              Order <span className="text-[#00A63E]">Online</span>
            </h1>
            <p className="text-gray-300 text-lg">
              Build your order below and send it to us on WhatsApp for pickup or delivery. No
              account needed — your order is saved on this device until you send it.
            </p>
          </div>

          <OrderExperience />
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-black border-t border-gray-800 relative z-10">
        <div className="bg-black/90 backdrop-blur-sm">
          <div className="container mx-auto px-4 py-12">
            <div className="grid md:grid-cols-3 gap-8">
              <div>
                <h3 className="text-2xl font-bold text-[#00A63E] mb-4">Visit Us Today</h3>
                <div className="space-y-3 text-gray-300">
                  <div className="flex items-start">
                    <MapPin className="w-5 h-5 mr-2 text-[#00A63E] mt-1 flex-shrink-0" />
                    <div>
                      <p>{RESTAURANT.addressLine1}</p>
                      <p>{RESTAURANT.addressLine2}</p>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <Phone className="w-5 h-5 mr-2 text-[#00A63E]" />
                    <a href={RESTAURANT.phoneHref} className="hover:text-[#00A63E] transition-colors">
                      {RESTAURANT.phone}
                    </a>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-[#00A63E] mb-4">Opening Hours</h3>
                <div className="space-y-2 text-gray-300">
                  <div className="flex items-center">
                    <Clock className="w-5 h-5 mr-2 text-[#00A63E]" />
                    <div>
                      <p>{RESTAURANT.hours.weekdays}</p>
                      <p>{RESTAURANT.hours.weekends}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-[#00A63E] mb-4">Quick Links</h3>
                <div className="space-y-3">
                  <Button asChild variant="outline" className="w-full border-[#00A63E] text-[#00A63E] hover:bg-[#00A63E] hover:text-white bg-transparent">
                    <a href={RESTAURANT.mapsUrl} target="_blank" rel="noopener noreferrer">Get Directions</a>
                  </Button>
                  <Link href="/menu" className="flex items-center justify-center text-[#00A63E] font-semibold hover:text-[#008A35] transition-colors">
                    View Full Menu
                  </Link>
                  <p className="text-center text-gray-400 text-sm">{RESTAURANT.address}</p>
                </div>
              </div>
            </div>

            <div className="border-t border-gray-800 mt-8 pt-8">
              <div className="flex flex-col md:flex-row justify-between items-center">
                <div className="flex flex-wrap gap-x-6 gap-y-2 mb-4 md:mb-0 items-center justify-center">
                  <Link href="/" className="text-gray-300 hover:text-[#00A63E] transition-colors">Home</Link>
                  <Link href="/about" className="text-gray-300 hover:text-[#00A63E] transition-colors">About</Link>
                  <Link href="/menu" className="text-gray-300 hover:text-[#00A63E] transition-colors">Menu</Link>
                  <Link href="/order" className="text-gray-300 hover:text-[#00A63E] transition-colors">Order Online</Link>
                  <Link href="/contact" className="text-gray-300 hover:text-[#00A63E] transition-colors">Contact</Link>
                </div>
                <p className="text-gray-400 text-sm">© {new Date().getFullYear()} {RESTAURANT.name}. All rights reserved.</p>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
