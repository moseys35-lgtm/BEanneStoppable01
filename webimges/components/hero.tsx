import Image from "next/image"
import { ArrowUpRight, Dumbbell, Phone } from "lucide-react"
import { copy } from "@/lib/copy"
import { images, site } from "@/lib/site"
import { Marquee } from "@/components/marquee"

export function Hero() {
  return (
    <section id="top" className="relative border-b border-line">
      <div className="mx-auto grid max-w-7xl lg:grid-cols-[1.05fr_0.95fr]">
        <div className="flex flex-col justify-center px-5 pb-14 pt-12 sm:px-8 lg:py-20 lg:pl-10 lg:pr-14">
          <p className="eyebrow flex items-start gap-3 text-muted sm:items-center">
            <span className="mt-1.5 h-px w-8 shrink-0 bg-signal sm:mt-0" aria-hidden="true" />
            {copy.hero.eyebrow}
          </p>

          <h1 className="display-xl mt-7 text-[12.5vw] leading-[0.88] sm:text-[4.6rem] lg:text-[6.2vw] xl:text-[4.9rem]">
            <span className="block whitespace-nowrap">{copy.hero.titleTop}</span>
            <span className="block whitespace-nowrap text-signal">{copy.hero.titleBottom}</span>
          </h1>

          <p className="mt-7 max-w-xl text-lg leading-relaxed text-muted">
            {copy.hero.subheadline}
          </p>

          <div className="mt-9 flex flex-col gap-3 xl:flex-row xl:items-center">
            <a
              href={site.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full bg-signal px-7 py-4 text-base font-bold text-signal-foreground transition-colors hover:bg-signal-soft"
            >
              {copy.hero.primaryCta}
              <ArrowUpRight className="size-5" aria-hidden="true" />
            </a>
            <a
              href={site.phoneHref}
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full border border-line px-7 py-4 text-base font-bold text-foreground transition-colors hover:border-foreground"
            >
              <Phone className="size-4" aria-hidden="true" />
              {copy.hero.secondaryCta}
            </a>
          </div>

          <dl className="mt-12 grid gap-6 border-t border-line pt-7 sm:grid-cols-3 sm:gap-4">
            {copy.hero.facts.map((fact) => (
              <div key={fact.label}>
                <dt className="eyebrow text-muted">{fact.label}</dt>
                <dd className="mt-2 font-display text-xl uppercase leading-tight text-foreground">
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative order-first h-[46svh] min-h-[300px] overflow-hidden bg-surface sm:h-[58svh] lg:order-none lg:h-auto lg:min-h-[calc(100svh-5rem)]">
          <Image
            src={images.hero}
            alt="Anne gripping two dumbbells in the starting position of a deadlift"
            fill
            priority
            sizes="(min-width: 1024px) 48vw, 100vw"
            className="object-cover object-[50%_35%]"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/10 to-transparent lg:bg-gradient-to-r lg:from-background lg:via-background/10 lg:to-transparent"
            aria-hidden="true"
          />
          <div className="absolute bottom-5 left-5 flex items-center gap-3 rounded-2xl border border-line bg-background/85 p-3 pr-5 backdrop-blur-md">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-signal text-signal-foreground">
              <Dumbbell className="size-5" aria-hidden="true" />
            </span>
            <div>
              <p className="font-display text-xl uppercase leading-none">{copy.hero.coachCard.name}</p>
              <p className="mt-1 text-xs text-muted">{copy.hero.coachCard.role}</p>
            </div>
          </div>
        </div>
      </div>
      <Marquee />
    </section>
  )
}
