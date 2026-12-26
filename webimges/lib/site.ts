const RAW_IMAGES =
  "https://raw.githubusercontent.com/moseys35-lgtm/BEanneStoppable01/main/webimges"

export const images = {
  hero: `${RAW_IMAGES}/gallery4.jpeg`,
  about: `${RAW_IMAGES}/gallery1.jpeg`,
  gallery: [
    { src: `${RAW_IMAGES}/gallery5.jpeg`, alt: "Anne performing a dumbbell squat inside a squat rack" },
    { src: `${RAW_IMAGES}/gallery3.jpeg`, alt: "Anne setting up on a seated resistance machine" },
    { src: `${RAW_IMAGES}/gallery2.jpeg`, alt: "Anne working through a seated machine press" },
  ],
  // Clip lives in the repo's webimges folder: upload annwebvid.mp4 to main and it appears in the gallery.
  video: `${RAW_IMAGES}/annwebvid.mp4`,
  videoPoster: `${RAW_IMAGES}/gallery3.jpeg`,
  videoImageFallbacks: [
    `${RAW_IMAGES}/annwebvid.jpeg`,
    `${RAW_IMAGES}/annwebvid.jpg`,
    `${RAW_IMAGES}/annwebvid.png`,
  ],
} as const

const whatsappMessage = "Hi Anne, I would like to book a training session."

// Override with NEXT_PUBLIC_SITE_URL when the site moves to a custom domain.
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://beannestoppable01-webimges.vercel.app"
).replace(/\/$/, "")

export const site = {
  name: "BeAnneStoppable",
  phoneDisplay: "+254 726 443 505",
  phoneHref: "tel:+254726443505",
  whatsappHref: `https://wa.me/254726443505?text=${encodeURIComponent(whatsappMessage)}`,
  email: "annewamboi713@gmail.com",
  emailHref: `mailto:annewamboi713@gmail.com?subject=${encodeURIComponent("Training enquiry — BeAnneStoppable")}`,
  location: "Eldoret, Kenya",
} as const

// Update these profile URLs when Anne's official handles are confirmed.
export const socials = [
  { key: "instagram", label: "Instagram", href: "https://www.instagram.com/beannestoppable" },
  { key: "facebook", label: "Facebook", href: "https://www.facebook.com/beannestoppable" },
  { key: "tiktok", label: "TikTok", href: "https://www.tiktok.com/@beannestoppable" },
  { key: "youtube", label: "YouTube", href: "https://www.youtube.com/@beannestoppable" },
] as const

export type SocialKey = (typeof socials)[number]["key"]
