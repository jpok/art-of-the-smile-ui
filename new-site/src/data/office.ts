export type Artwork = {
  src: string
  title: string
  artist: string
  /** Width / height, so the masonry grid can lay out before the images arrive. */
  aspect: number
}

export const artwork: Artwork[] = [
  {
    src: "/art/art-1.webp",
    title: "Sundown Across the Lake in Tuscany",
    artist: "Ruth Barett",
    aspect: 1.33,
  },
  { src: "/art/art-2.webp", title: "Golden Bars", artist: "Ruth Barett", aspect: 0.78 },
  {
    src: "/art/art-3.webp",
    title: "Twilight Road Through Tuscany",
    artist: "Ruth Barett",
    aspect: 1,
  },
  { src: "/art/art-4.webp", title: "The Forrest", artist: "Jeff Lange", aspect: 0.75 },
  {
    src: "/art/art-5.webp",
    title: "Concentric Circles",
    artist: "Jeff Lange",
    aspect: 1.33,
  },
  {
    src: "/art/art-6.webp",
    title: "Stacked Yellow Roses",
    artist: "Keith Abney",
    aspect: 0.8,
  },
  { src: "/art/art-7.webp", title: "Untitled", artist: "Art of the Smile collection", aspect: 1.33 },
]

export const officePhotos = [
  "/office/office-1.webp",
  "/office/office-2.webp",
  "/office/office-3.webp",
  "/office/office-4.webp",
  "/office/office-5.webp",
  "/office/office-6.webp",
  "/office/office-7.webp",
  "/office/office-8.webp",
  "/office/office-9.webp",
  "/office/office-10.webp",
]

export const amenities = [
  "Wi-Fi wireless internet",
  "A TV at every dental chair",
  "Original artwork throughout",
  "Tempur-Pedic neck pillows",
  "Soft, incandescent lighting",
  "Fleece blankets",
  "Large plasma screen TV",
  "Hundreds of movies available",
  "Aromatic candles throughout the office",
]
