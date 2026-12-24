"use client"

import { useState } from "react"

export type GalleryClip = { kind: "video" | "image"; src: string }

type GalleryVideoProps = {
  clip: GalleryClip | null
  poster: string
}

export function GalleryVideo({ clip, poster }: GalleryVideoProps) {
  const [failed, setFailed] = useState(false)
  if (!clip || failed) return null

  return (
    <figure className="relative aspect-video overflow-hidden rounded-2xl bg-surface sm:col-span-3">
      {clip.kind === "image" ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={clip.src}
          alt="Anne coaching a training session in the gym"
          className="h-full w-full object-cover"
          onError={() => setFailed(true)}
        />
      ) : (
        <video
          src={clip.src}
          poster={poster}
          controls
          playsInline
          preload="metadata"
          aria-label="Video of Anne coaching in the gym"
          className="h-full w-full object-cover"
          onError={() => setFailed(true)}
        />
      )}
    </figure>
  )
}
