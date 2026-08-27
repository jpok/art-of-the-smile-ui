/**
 * Removes a seamless white studio background from a portrait, leaving the subject on
 * transparency. Only white that is *connected to the image border* is removed, so
 * teeth, white collars and catchlights inside the subject are never touched.
 */
import sharp from "sharp"

/**
 * Fully transparent at or above `HARD`, fully opaque at `SOFT`, feathered between.
 * `SOFT` has to reach well down into the studio falloff or a white halo survives
 * around hair; `MAX_CHROMA` is what stops the fill from eating skin and blonde hair.
 */
const HARD = 247
const SOFT = 196
const MAX_CHROMA = 14

export async function cutout(from, to) {
  const { data, info } = await sharp(from)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true })

  const { width, height, channels } = info
  const pixels = width * height
  const isBackground = new Uint8Array(pixels)
  const queue = new Int32Array(pixels)
  let head = 0
  let tail = 0

  const lumaAt = (offset) =>
    0.299 * data[offset] + 0.587 * data[offset + 1] + 0.114 * data[offset + 2]

  const sweepLike = (index) => {
    const offset = index * channels
    const chroma =
      Math.max(data[offset], data[offset + 1], data[offset + 2]) -
      Math.min(data[offset], data[offset + 1], data[offset + 2])
    return lumaAt(offset) >= SOFT && chroma <= MAX_CHROMA
  }

  const push = (index) => {
    if (isBackground[index] || !sweepLike(index)) return
    isBackground[index] = 1
    queue[tail++] = index
  }

  for (let x = 0; x < width; x++) {
    push(x)
    push((height - 1) * width + x)
  }
  for (let y = 0; y < height; y++) {
    push(y * width)
    push(y * width + width - 1)
  }

  while (head < tail) {
    const index = queue[head++]
    const x = index % width
    const y = (index / width) | 0
    if (x > 0) push(index - 1)
    if (x < width - 1) push(index + 1)
    if (y > 0) push(index - width)
    if (y < height - 1) push(index + width)
  }

  let cleared = 0
  for (let index = 0; index < pixels; index++) {
    if (!isBackground[index]) continue
    const offset = index * channels
    const luma = lumaAt(offset)
    const alpha =
      luma >= HARD ? 0 : Math.round(255 * (1 - (luma - SOFT) / (HARD - SOFT)))
    data[offset + 3] = alpha

    if (alpha === 0) {
      cleared++
      continue
    }

    // Decontaminate: the pixel is a blend of subject over white, so back the white
    // out. Without this, feathered hair keeps a bright fringe on dark panels.
    const a = alpha / 255
    for (let channel = 0; channel < 3; channel++) {
      const value = (data[offset + channel] - (1 - a) * 255) / a
      data[offset + channel] = Math.max(0, Math.min(255, Math.round(value)))
    }
  }

  await sharp(data, { raw: { width, height, channels } })
    .webp({ quality: 86, effort: 6, alphaQuality: 100 })
    .toFile(to)

  return ((cleared / pixels) * 100).toFixed(1)
}
