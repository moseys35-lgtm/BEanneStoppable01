import { SiteHeader } from "@/components/site-header"
import { Hero } from "@/components/hero"
import { About } from "@/components/about"
import { Services } from "@/components/services"
import { WhyChoose } from "@/components/why-choose"
import { Gallery } from "@/components/gallery"
import { Booking } from "@/components/booking"
import { SiteFooter } from "@/components/site-footer"
import { ContactBubble } from "@/components/contact-bubble"
import { StructuredData } from "@/components/structured-data"

export default function HomePage() {
  return (
    <>
      <StructuredData />
      <SiteHeader />
      <main id="main">
        <Hero />
        <About />
        <Services />
        <WhyChoose />
        <Gallery />
        <Booking />
      </main>
      <SiteFooter />
      <ContactBubble />
    </>
  )
}
