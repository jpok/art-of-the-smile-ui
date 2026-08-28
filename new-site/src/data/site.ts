export const site = {
  name: "Art of the Smile",
  tagline: "Cosmetic & general dentistry in Buckhead, Atlanta",
  description:
    "Art of the Smile is a Buckhead, Atlanta dental practice led by Dr. Brock Tekin, DMD — a synergistic blend of artistry and technology, offering Invisalign, porcelain veneers, implants, crowns and preventive care.",
  url: "https://artofthesmile.com",
  phone: "(404) 355-5332",
  phoneHref: "tel:+14043555332",
  email: "info@artofthesmile.com",
  paymentUrl: "https://pay.balancecollect.com/m/artofsmile",
  newPatientFormUrl: "/new-patient-form.pdf",
  address: {
    street: "3280 Howell Mill Rd NW, Suite 112",
    locality: "Atlanta",
    region: "GA",
    postalCode: "30327",
    neighborhood: "West Paces Ferry / Northside, Buckhead",
  },
  geo: { latitude: 33.843864, longitude: -84.428935 },
  mapsUrl:
    "https://www.google.com/maps?ll=33.843864,-84.428935&z=16&t=m&hl=en&gl=US&mapclient=embed&cid=1846791852298051708",
  mapEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3313.776892430754!2d-84.43112398255614!3d33.843863899999995!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x88f50550b18cb10b%3A0x19a11f67aa4fa07c!2sDr.%20Brock%20F.%20Tekin%2C%20DMD!5e0!3m2!1sen!2sus!4v1647389365362!5m2!1sen!2sus",
  tourEmbedUrl:
    "https://www.google.com/maps/embed?pb=!4v1647387899793!6m8!1m7!1sCAoSLEFGMVFpcE05alAyekVtdGlhN3hEVGVmeWVDMkNPZ3dwU1d1OExTNGFBYnNE!2m2!1d33.84383236539094!2d-84.42861147735022!3f128.37850931082272!4f-11.021477472862614!5f0.4000000000000002",
} as const

export const navigation = [
  { href: "/", label: "Home" },
  { href: "/procedures", label: "Procedures" },
  { href: "/technology", label: "Technology" },
  { href: "/our-office", label: "Our Office" },
  { href: "/our-location", label: "Location" },
] as const

/** `day` uses `Date.getDay()` so the header can show a live open/closed state. */
export const officeHours = [
  { day: 1, label: "Monday", open: "8:30", close: "16:00", display: "8:30am – 4:00pm" },
  { day: 2, label: "Tuesday", open: "8:30", close: "16:00", display: "8:30am – 4:00pm" },
  { day: 3, label: "Wednesday", open: "7:30", close: "15:30", display: "7:30am – 3:30pm" },
  { day: 4, label: "Thursday", open: "8:30", close: "16:00", display: "8:30am – 4:00pm" },
  { day: 5, label: "Friday", open: "7:30", close: "14:00", display: "7:30am – 2:00pm" },
  { day: 6, label: "Saturday", open: null, close: null, display: "Closed" },
  { day: 0, label: "Sunday", open: null, close: null, display: "Closed" },
] as const

export const socialLinks = [
  { label: "Google", href: "https://g.page/BrockTekinDDS?share", icon: "google" },
  { label: "Instagram", href: "https://www.instagram.com/art_of_the_smile/?hl=en", icon: "instagram" },
  { label: "Facebook", href: "https://www.facebook.com/ArtoftheSmile/", icon: "facebook" },
  { label: "YouTube", href: "https://www.youtube.com/user/DrBrockTekin", icon: "youtube" },
  { label: "Yelp", href: "https://www.yelp.com/biz/art-of-the-smile-atlanta", icon: "yelp" },
] as const

export const directions: {
  title: string
  body: string
  warning?: string
}[] = [
  {
    title: "From I-75",
    body: "Take exit #255: West Paces / Northside — it's the closest. From Northside Parkway (US-41), turn west on Howell Mill Road. We're in the first building on the right: 3280 Howell Mill Road, the Northwest Medical Center.",
    warning:
      "Do not take exit #252 (Howell Mill) — you'll end up seven miles away.",
  },
  {
    title: "Parking & entrance",
    body: "Come a few minutes early, the lot can fill up. If you enter the building from street level, use the East Entrance. We're on the 1st floor, Suite 112.",
  },
]
