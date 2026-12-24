import { copy } from "@/lib/copy"

export function Marquee() {
  const items = copy.marquee.items

  return (
    <div
      aria-hidden="true"
      className="overflow-hidden border-y border-signal bg-signal py-3.5 text-signal-foreground"
    >
      <div className="marquee-track flex w-max items-center">
        {[0, 1].map((track) => (
          <div key={track} className="flex shrink-0 items-center">
            {items.map((item) => (
              <span
                key={item}
                className="flex items-center gap-6 px-6 font-display text-2xl uppercase leading-none sm:text-3xl"
              >
                {item}
                <span className="size-2 shrink-0 rotate-45 bg-signal-foreground" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
