"use client"

import { useEffect, useRef, useState, type ComponentType, type SVGProps } from "react"
import { Mail, MessageCircle, Plus } from "lucide-react"
import {
  FacebookIcon,
  InstagramIcon,
  TikTokIcon,
  YouTubeIcon,
} from "@/components/brand-icons"
import { site, socials, type SocialKey } from "@/lib/site"

type IconComponent = ComponentType<SVGProps<SVGSVGElement>>

const socialIcons: Record<SocialKey, IconComponent> = {
  instagram: InstagramIcon,
  facebook: FacebookIcon,
  tiktok: TikTokIcon,
  youtube: YouTubeIcon,
}

const bookingLinks = [
  {
    key: "whatsapp",
    label: "Book on WhatsApp",
    href: site.whatsappHref,
    external: true,
    Icon: MessageCircle,
    tone: "bg-signal text-signal-foreground",
  },
  {
    key: "email",
    label: "Email for bookings",
    href: site.emailHref,
    external: false,
    Icon: Mail,
    tone: "bg-foreground text-background",
  },
] as const

const labelClass =
  "rounded-full bg-surface/95 px-3 py-1.5 text-[13px] font-bold leading-none text-foreground shadow-lg shadow-black/30 ring-1 ring-line backdrop-blur-sm"
const iconWrapClass =
  "inline-flex size-11 shrink-0 items-center justify-center rounded-full ring-1 ring-white/10 shadow-lg shadow-black/40 transition-transform duration-200 group-hover:scale-110 group-focus-visible:scale-110"

export function ContactBubble() {
  const [open, setOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false)
        buttonRef.current?.focus()
      }
    }

    function onPointerDown(event: PointerEvent) {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) {
        setOpen(false)
      }
    }

    document.addEventListener("keydown", onKeyDown)
    document.addEventListener("pointerdown", onPointerDown)
    return () => {
      document.removeEventListener("keydown", onKeyDown)
      document.removeEventListener("pointerdown", onPointerDown)
    }
  }, [open])

  return (
    <div
      ref={rootRef}
      className="fixed bottom-5 right-5 z-40 flex flex-col-reverse items-end gap-3 sm:bottom-7 sm:right-7"
    >
      <button
        ref={buttonRef}
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-controls="contact-links"
        aria-label={open ? "Close booking and social links" : "Open booking and social links"}
        className="inline-flex size-14 items-center justify-center rounded-full bg-signal text-signal-foreground shadow-[0_16px_40px_rgba(0,0,0,0.55)] ring-1 ring-black/50 transition-transform duration-200 hover:scale-105 active:scale-95"
      >
        <Plus
          className={`size-6 transition-transform duration-200 ${open ? "rotate-45" : ""}`}
          aria-hidden="true"
        />
      </button>

      {open && (
        <div id="contact-links" className="bubble-in flex flex-col items-end gap-2">
          {bookingLinks.map(({ key, label, href, external, Icon, tone }) => (
            <a
              key={key}
              href={href}
              {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              onClick={() => setOpen(false)}
              className="group flex items-center justify-end gap-2"
            >
              <span className={labelClass}>
                {label}
                {external && <span className="sr-only"> (opens in a new tab)</span>}
              </span>
              <span className={`${iconWrapClass} ${tone}`}>
                <Icon className="size-5" aria-hidden="true" />
              </span>
            </a>
          ))}

          <span className="my-1 h-px w-full bg-line" aria-hidden="true" />

          {socials.map((social) => {
            const Icon = socialIcons[social.key]
            return (
              <a
                key={social.key}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                className="group flex items-center justify-end gap-2"
              >
                <span className={labelClass}>
                  {social.label}
                  <span className="sr-only"> (opens in a new tab)</span>
                </span>
                <span className={`${iconWrapClass} bg-surface-raised text-foreground`}>
                  <Icon className="size-5" />
                </span>
              </a>
            )
          })}
        </div>
      )}
    </div>
  )
}
