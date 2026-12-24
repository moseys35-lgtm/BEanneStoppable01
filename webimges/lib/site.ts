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
} as const

const whatsappMessage = "Hi Anne, I would like to book a training session."

export const site = {
  name: "BeAnneStoppable",
  phoneDisplay: "+254 726 443 505",
  phoneHref: "tel:+254726443505",
  whatsappHref: `https://wa.me/254726443505?text=${encodeURIComponent(whatsappMessage)}`,
  email: "annewamboi713@gmail.com",
  emailHref: `mailto:annewamboi713@gmail.com?subject=${encodeURIComponent("Training enquiry — BeAnneStoppable")}`,
  location: "Eldoret, Kenya",
} as const
