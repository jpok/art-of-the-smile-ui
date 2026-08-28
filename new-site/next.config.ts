import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  // The legacy Nuxt app still has a lockfile one directory up; pin the root explicitly.
  turbopack: { root: __dirname },
  images: {
    // All imagery is local and already re-encoded by scripts/prepare-assets.mjs.
    formats: ["image/avif", "image/webp"],
    qualities: [75, 85],
    minimumCacheTTL: 31536000,
  },
  async redirects() {
    return [
      // The legacy Nuxt site linked the intake form at this path.
      { source: "/new-patient-form", destination: "/new-patient-form.pdf", permanent: true },
    ]
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
        ],
      },
    ]
  },
}

export default nextConfig
