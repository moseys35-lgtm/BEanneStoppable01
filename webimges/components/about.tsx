import Image from "next/image"
import { copy } from "@/lib/copy"
import { images } from "@/lib/site"

export function About() {
  return (
    <section id="about" className="scroll-mt-20 border-b border-line">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-10 lg:py-28">
        <div className="lg:col-span-5">
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-surface">
            <Image
              src={images.about}
              alt="Anne curling a pair of heavy dumbbells during a strength session"
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover object-center"
            />
          </div>
          <p className="mt-4 text-sm text-muted">{copy.about.caption}</p>
        </div>

        <div className="flex flex-col justify-center lg:col-span-7">
          <p className="eyebrow text-signal">{copy.about.eyebrow}</p>
          <h2 className="display-xl mt-4 text-5xl sm:text-6xl lg:text-7xl">
            {copy.about.title}
          </h2>
          <div className="mt-7 max-w-xl space-y-5 text-lg leading-relaxed text-muted">
            {copy.about.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
