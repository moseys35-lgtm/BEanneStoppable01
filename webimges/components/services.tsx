import { Dumbbell, Flame, Salad, Smartphone } from "lucide-react"
import { copy } from "@/lib/copy"

const icons = [Dumbbell, Flame, Smartphone, Salad]

export function Services() {
  return (
    <section id="services" className="scroll-mt-20 border-b border-line bg-surface">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-10 lg:py-28">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow text-signal">{copy.services.eyebrow}</p>
            <h2 className="display-xl mt-4 text-5xl sm:text-6xl lg:text-7xl">
              {copy.services.title}
            </h2>
          </div>
          <p className="max-w-sm text-muted md:text-right">{copy.services.intro}</p>
        </div>

        <ul className="mt-12 border-t border-line">
          {copy.services.items.map((service, index) => {
            const Icon = icons[index]
            return (
              <li key={service.title} className="group border-b border-line">
                <div className="grid gap-4 py-8 md:grid-cols-12 md:gap-8 md:py-10">
                  <div className="flex items-start gap-4 md:col-span-5">
                    <span className="mt-0.5 flex size-11 shrink-0 items-center justify-center rounded-full border border-line bg-background text-signal transition-colors duration-300 group-hover:border-signal group-hover:bg-signal group-hover:text-signal-foreground">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <h3 className="display-xl text-3xl transition-colors duration-300 group-hover:text-signal sm:text-4xl lg:text-[2.6rem]">
                      {service.title}
                    </h3>
                  </div>
                  <p className="text-muted leading-relaxed md:col-span-6 md:col-start-7 md:text-lg">
                    {service.description}
                  </p>
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
