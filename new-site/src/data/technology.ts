export type Technology = {
  title: string
  blurb: string
  icon: string
  photo?: string
  logo?: string
  logoAlt?: string
  stat?: { value: string; label: string }
}

export const technology: Technology[] = [
  {
    title: "Intra-oral digital scanner",
    blurb:
      "No more goopy impression material in your mouth. Scanning teeth to provide digital impressions is the latest technology in dentistry. Incredible accuracy combined with patient comfort is paramount at Art of the Smile.",
    icon: "/intra-oral.svg",
    photo: "/intra-oral-pic.webp",
    logo: "/itero-digital-practice.webp",
    logoAlt: "iTero digital practice",
    stat: { value: "0", label: "impression trays" },
  },
  {
    title: "ISolite dryfield illuminator",
    blurb:
      "Delivers a clear, well-lighted and open patient mouth. The combination of comfortable tongue and cheek retraction, continuous hands-free suction, and illumination helps speed procedures. The device gently holds the mouth and delivers state-of-the-art isolation and humidity control, which improves dental outcomes.",
    icon: "/flashlight-icon.svg",
    photo: "/isolate-pic.webp",
    logo: "/invisalign-provider.webp",
    logoAlt: "Invisalign preferred provider",
    stat: { value: "30%", label: "faster procedures" },
  },
  {
    title: "Professional digital camera",
    blurb:
      "A picture is worth a thousand words. Close-up digital photographs of your teeth serve to document and educate. All images — photographs and x-rays — can be instantly displayed for you to see on a high-definition television, and are saved in your digital chart. Dr. Tekin loves to photograph.",
    icon: "/camera-icon.svg",
    photo: "/veneer-before-after.webp",
    stat: { value: "HD", label: "chairside display" },
  },
  {
    title: "Sterilization center",
    blurb:
      "Our office is fully OSHA compliant. We are very proud of our state-of-the-art sterilization center, but we don't just stop there. We go the extra mile with weekly third-party sterilization audits to make sure procedures are at peak level for your safety. We even use a special water bottle sterilization system proven to eliminate bacteria problems.",
    icon: "/doctor-icon.svg",
    stat: { value: "Weekly", label: "third-party audits" },
  },
  {
    title: "Digital x-rays",
    blurb:
      "No more waiting for film development. X-ray images appear instantaneously, like a digital camera — and radiation exposure is 40% less.",
    icon: "/x-ray-icon.svg",
    stat: { value: "40%", label: "less radiation" },
  },
]

export const products = [
  {
    name: "Colgate Tooth Whitening System",
    detail: "In-office or take-home whitening to get a beautiful, white smile.",
  },
  {
    name: "Philips Sonicare Toothbrushes",
    detail: "Professional powered toothbrush.",
  },
  {
    name: "PreviDent 5000 Plus Toothpaste",
    detail: "For patients that need extra fluoride.",
  },
  {
    name: "Oral-B & Biotene dry mouth products",
    detail: "A hydrated mouth is a healthy mouth.",
  },
]
