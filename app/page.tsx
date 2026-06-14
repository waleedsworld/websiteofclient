import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { MapPin, Phone, Clock } from "lucide-react"
import Image from "next/image"
import { MobileNav } from "@/components/mobile-nav"
import { ScrollReveal } from "@/components/scroll-reveal"
import { Hero } from "@/components/hero"
import { RESTAURANT } from "@/lib/restaurant"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: { absolute: 'Shahi Dera Restaurant - Authentic Pakistani Cuisine in Lakemba, Sydney' },
  description: 'Welcome to Shahi Dera Restaurant in Lakemba, Sydney. Experience authentic Pakistani flavors with traditional recipes and warm hospitality.',
  alternates: { canonical: '/' },
}

export default function Home() {
  return (
    <div
      className="min-h-screen text-white"
      style={{
        backgroundImage: "url(/background.jpg)",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        backgroundAttachment: "fixed",
      }}
    >
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-black/30 border-b border-white/10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Image src="/logo.png" alt="Shahi Dera Restaurant" width={60} height={60} className="h-12 w-auto" />
              <div>
                <p className="text-xl font-bold text-white">Shahi Dera</p>
                <p className="text-sm text-[#00A63E]">Authentic Pakistani Cuisine</p>
              </div>
            </div>

            <nav aria-label="Main navigation" className="hidden md:flex items-center space-x-8">
              <a href="#home" data-active="true" className="nav-underline text-[#00A63E] hover:text-[#00A63E] transition-colors font-medium">
                Home
              </a>
              <Link href="/about" className="nav-underline text-white hover:text-[#00A63E] transition-colors">
                About
              </Link>
              <Link href="/menu" className="nav-underline text-white hover:text-[#00A63E] transition-colors">
                Menu
              </Link>
              <Link href="/order" className="nav-underline text-white hover:text-[#00A63E] transition-colors">
                Order Online
              </Link>
              <Link href="/contact" className="nav-underline text-white hover:text-[#00A63E] transition-colors">
                Contact
              </Link>
            </nav>

            <div className="flex items-center space-x-4">
              <Button asChild className="btn-shine hidden md:block bg-[#00A63E] hover:bg-[#008A35] px-6 py-2 rounded-lg transition-all duration-200">
                <a href={RESTAURANT.phoneHref}>Order Now</a>
              </Button>
              <MobileNav />
            </div>
          </div>
        </div>
      </header>

      <main id="main-content" tabIndex={-1}>
      {/* Hero Section (A/B — append ?variant=b to preview the alternate) */}
      <Hero />

      {/* Signature Dishes */}
      <section id="menu" className="container mx-auto px-4 pb-16">
        <div className="bg-black/70 backdrop-blur-sm rounded-2xl p-8">
          <h2 className="text-4xl font-bold text-white mb-4 text-center">Signature Dishes</h2>
          <p className="text-lg text-gray-300 text-center mb-12 max-w-2xl mx-auto">
            Discover our most beloved traditional Pakistani dishes, prepared with authentic recipes
          </p>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <ScrollReveal delay={0}>
            <Card className="dish-card group bg-black/80 border-[#00A63E] border-2 overflow-hidden backdrop-blur-sm">
              <div className="img-frame relative mx-0 my-[-25px]">
                <Image
                  src="/chicken-biryani.jpg"
                  alt="Chicken Biryani"
                  width={400}
                  height={200}
                  className="img-zoom w-full h-48 object-cover"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-70 transition-opacity duration-300 group-hover:opacity-40" />
                <div className="absolute top-4 right-4 bg-[#00A63E] text-white px-3 py-1 rounded-full font-bold shadow-lg">
                  $18
                </div>
              </div>
              <CardContent className="p-6">
                <h3 className="text-2xl font-bold text-white mb-3">Chicken Biryani</h3>
                <p className="text-gray-300 mb-6">Aromatic basmati rice with tender chicken and traditional spices</p>
                <Button asChild className="btn-shine w-full bg-[#00A63E] hover:bg-[#008A35]">
                  <a href={RESTAURANT.phoneHref}>Order Now</a>
                </Button>
              </CardContent>
            </Card>
            </ScrollReveal>

            <ScrollReveal delay={120}>
            <Card className="dish-card group bg-black/80 border-[#00A63E] border-2 overflow-hidden backdrop-blur-sm">
              <div className="img-frame relative my-[-25px]">
                <Image
                  src="/lamb-karahi-copper-pot.jpg"
                  alt="Lamb Karahi"
                  width={400}
                  height={200}
                  className="img-zoom w-full h-48 object-cover"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-70 transition-opacity duration-300 group-hover:opacity-40" />
                <div className="absolute top-4 right-4 bg-[#00A63E] text-white px-3 py-1 rounded-full font-bold shadow-lg">
                  $26
                </div>
              </div>
              <CardContent className="p-6">
                <h3 className="text-2xl font-bold text-white mb-3">Lamb Karahi</h3>
                <p className="text-gray-300 mb-6">Slow-cooked lamb in traditional karahi with fresh herbs</p>
                <Button asChild className="btn-shine w-full bg-[#00A63E] hover:bg-[#008A35]">
                  <a href={RESTAURANT.phoneHref}>Order Now</a>
                </Button>
              </CardContent>
            </Card>
            </ScrollReveal>

            <ScrollReveal delay={240}>
            <Card className="dish-card group bg-black/80 border-[#00A63E] border-2 overflow-hidden backdrop-blur-sm">
              <div className="img-frame relative my-[-25px]">
                <Image
                  src="/beef-nihari-stew.jpg"
                  alt="Beef Nihari"
                  width={400}
                  height={200}
                  className="img-zoom w-full h-48 object-cover"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-70 transition-opacity duration-300 group-hover:opacity-40" />
                <div className="absolute top-4 right-4 bg-[#00A63E] text-white px-3 py-1 rounded-full font-bold shadow-lg">
                  $24
                </div>
              </div>
              <CardContent className="p-6">
                <h3 className="text-2xl font-bold text-white mb-3">Beef Nihari</h3>
                <p className="text-gray-300 mb-6">Traditional slow-cooked beef stew with authentic spices</p>
                <Button asChild className="btn-shine w-full bg-[#00A63E] hover:bg-[#008A35]">
                  <a href={RESTAURANT.phoneHref}>Order Now</a>
                </Button>
              </CardContent>
            </Card>
            </ScrollReveal>
          </div>
        </div>
      </section>
      </main>

      {/* Footer */}
      <footer className="bg-black border-t border-gray-800 mt-16">
        <div className="bg-black/90 backdrop-blur-sm">
          <div className="container mx-auto px-4 py-12">
            <div className="grid md:grid-cols-3 gap-8">
              {/* Visit Us */}
              <div>
                <h3 className="text-2xl font-bold text-[#00A63E] mb-4">Visit Us Today</h3>
                <div className="space-y-3 text-gray-300">
                  <div className="flex items-start">
                    <MapPin className="w-5 h-5 mr-2 text-[#00A63E] mt-1 flex-shrink-0" />
                    <div>
                      <p>969-971 Canterbury Road</p>
                      <p>Lakemba 2195, Sydney</p>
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

              {/* Opening Hours */}
              <div>
                <h3 className="text-2xl font-bold text-[#00A63E] mb-4">Opening Hours</h3>
                <div className="space-y-2 text-gray-300">
                  <div className="flex items-center">
                    <Clock className="w-5 h-5 mr-2 text-[#00A63E]" />
                    <div>
                      <p>Monday - Friday: 8:00 AM - 11:00 PM</p>
                      <p>Saturday - Sunday: 8:00 AM - 12:00 AM</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Quick Links */}
              <div>
                <h3 className="text-2xl font-bold text-[#00A63E] mb-4">Quick Links</h3>
                <div className="space-y-3">
                  <Button
                    asChild
                    variant="outline"
                    className="w-full border-[#00A63E] text-[#00A63E] hover:bg-[#00A63E] hover:text-white bg-transparent"
                  >
                    <a href={RESTAURANT.mapsUrl} target="_blank" rel="noopener noreferrer">
                      Get Directions
                    </a>
                  </Button>
                  <a
                    href={RESTAURANT.phoneHref}
                    className="flex items-center justify-center text-[#00A63E] font-semibold hover:text-[#008A35] transition-colors"
                  >
                    <Phone className="w-4 h-4 mr-2" />
                    {RESTAURANT.phone}
                  </a>
                  <p className="text-center text-gray-400 text-sm">969-971 Canterbury Road Lakemba 2195</p>
                </div>
              </div>
            </div>

            {/* Bottom Navigation */}
            <div className="border-t border-gray-800 mt-8 pt-8">
              <div className="flex flex-col md:flex-row justify-between items-center">
                <div className="flex flex-wrap justify-center md:justify-start items-center gap-x-6 gap-y-3 mb-4 md:mb-0">
                  <a href="#home" className="text-gray-300 hover:text-[#00A63E] transition-colors">
                    Home
                  </a>
                  <Link href="/about" className="text-gray-300 hover:text-[#00A63E] transition-colors">
                    About
                  </Link>
                  <Link href="/menu" className="text-gray-300 hover:text-[#00A63E] transition-colors">
                    Menu
                  </Link>
                  <Link href="/contact" className="text-gray-300 hover:text-[#00A63E] transition-colors">
                    Contact
                  </Link>
                  <Button asChild className="bg-[#00A63E] hover:bg-[#008A35]">
                    <a href={RESTAURANT.phoneHref}>Order Now</a>
                  </Button>
                </div>
                <p className="text-gray-400 text-sm">
                  © {new Date().getFullYear()} Shahi Dera Restaurant. All rights reserved.
                </p>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
