import { Mail, MapPin, MessageCircle, Phone } from "lucide-react"
import { copy } from "@/lib/copy"
import { site } from "@/lib/site"

export function Booking() {
  return (
    <section id="contact" className="scroll-mt-20 bg-signal text-signal-foreground">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 py-20 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-10 lg:py-28">
        <div className="lg:col-span-6">
          <p className="eyebrow">{copy.booking.eyebrow}</p>
          <h2 className="display-xl mt-4 text-6xl sm:text-7xl lg:text-8xl">
            {copy.booking.title}
          </h2>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-signal-foreground/85">
            {copy.booking.body}
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a
              href={site.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-signal-foreground px-7 py-4 text-base font-bold text-foreground transition-transform duration-300 hover:-translate-y-0.5"
            >
              <MessageCircle className="size-5" aria-hidden="true" />
              {copy.booking.primaryCta}
            </a>
            <a
              href={site.emailHref}
              className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-signal-foreground px-7 py-4 text-base font-bold text-signal-foreground transition-colors duration-300 hover:bg-signal-foreground hover:text-foreground"
            >
              <Mail className="size-5" aria-hidden="true" />
              {copy.booking.secondaryCta}
            </a>
          </div>
        </div>

        <div className="lg:col-span-5 lg:col-start-8">
          <h3 className="eyebrow">{copy.booking.detailsLabel}</h3>
          <ul className="mt-5 divide-y divide-signal-foreground/25 border-y border-signal-foreground/25">
            <li className="flex items-start gap-4 py-6">
              <Phone className="mt-1.5 size-5 shrink-0" aria-hidden="true" />
              <div>
                <p className="eyebrow text-signal-foreground/75">{copy.booking.labels.phone}</p>
                <a
                  href={site.phoneHref}
                  className="mt-1.5 block font-display text-3xl uppercase leading-none underline-offset-4 hover:underline sm:text-4xl"
                >
                  {site.phoneDisplay}
                </a>
              </div>
            </li>
            <li className="flex items-start gap-4 py-6">
              <Mail className="mt-1.5 size-5 shrink-0" aria-hidden="true" />
              <div className="min-w-0">
                <p className="eyebrow text-signal-foreground/75">{copy.booking.labels.email}</p>
                <a
                  href={site.emailHref}
                  className="mt-1.5 block break-all font-display text-2xl leading-tight underline-offset-4 hover:underline sm:text-3xl"
                >
                  {site.email}
                </a>
              </div>
            </li>
            <li className="flex items-start gap-4 py-6">
              <MapPin className="mt-1.5 size-5 shrink-0" aria-hidden="true" />
              <div>
                <p className="eyebrow text-signal-foreground/75">{copy.booking.labels.location}</p>
                <p className="mt-1.5 font-display text-3xl uppercase leading-none sm:text-4xl">
                  {site.location}
                </p>
                <p className="mt-2 text-sm text-signal-foreground/85">{copy.booking.locationNote}</p>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </section>
  )
}
