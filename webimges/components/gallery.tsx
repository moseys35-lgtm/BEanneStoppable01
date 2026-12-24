import Image from "next/image"
import { copy } from "@/lib/copy"
import { images } from "@/lib/site"
import { GalleryVideo, type GalleryClip } from "@/components/gallery-video"

async function isAvailable(url: string) {
  try {
    const response = await fetch(url, {
      method: "HEAD",
      next: { revalidate: 600 },
      signal: AbortSignal.timeout(5000),
    })
    return response.ok
  } catch {
    return false
  }
}

// annwebvid lives in the repo's webimges folder on main; check for it so the
// gallery only renders a clip that actually exists.
async function resolveClip(): Promise<GalleryClip | null> {
  const candidates: GalleryClip[] = [
    { kind: "video", src: images.video },
    ...images.videoImageFallbacks.map((src) => ({ kind: "image" as const, src })),
  ]
  const available = await Promise.all(candidates.map((candidate) => isAvailable(candidate.src)))
  return candidates.find((_, index) => available[index]) ?? null
}

export async function Gallery() {
  const clip = await resolveClip()

  return (
    <section id="gallery" className="scroll-mt-20 border-b border-line">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-10 lg:py-28">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow text-signal">{copy.gallery.eyebrow}</p>
            <h2 className="display-xl mt-4 text-5xl sm:text-6xl lg:text-7xl">
              {copy.gallery.title}
            </h2>
          </div>
          <p className="text-sm text-muted">{copy.gallery.note}</p>
        </div>

        <div className="mt-10 grid gap-3 sm:grid-cols-3 lg:gap-4">
          <GalleryVideo clip={clip} poster={images.videoPoster} />
          {images.gallery.map((image) => (
            <figure
              key={image.src}
              className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-surface"
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(min-width: 640px) 33vw, 100vw"
                className="object-cover transition-transform duration-700 ease-out hover:scale-105"
              />
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
