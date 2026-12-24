import { CalendarCheck, MessageCircle, ShieldCheck, TrendingUp } from "lucide-react"
import { copy } from "@/lib/copy"

const icons = [CalendarCheck, ShieldCheck, MessageCircle, TrendingUp]

export function WhyChoose() {
  return (
    <section id="why" className="scroll-mt-20 border-b border-line">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-10 lg:py-28">
        <div className="max-w-2xl">
          <p className="eyebrow text-signal">{copy.why.eyebrow}</p>
          <h2 className="display-xl mt-4 text-5xl sm:text-6xl lg:text-7xl">{copy.why.title}</h2>
        </div>

        <ul className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
          {copy.why.items.map((item, index) => {
            const Icon = icons[index]
            return (
              <li key={item.title} className="flex gap-5 bg-background p-7 sm:p-8 lg:p-9">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-signal text-signal-foreground">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-display text-2xl uppercase leading-tight">{item.title}</h3>
                  <p className="mt-2 leading-relaxed text-muted">{item.description}</p>
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
