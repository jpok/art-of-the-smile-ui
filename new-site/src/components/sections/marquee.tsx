const items = [
  "Invisalign preferred provider",
  "iTero digital scanner",
  "All-ceramic, metal-free crowns",
  "Digital x-rays — 40% less radiation",
  "Weekly third-party sterilization audits",
  "Original artwork in every room",
  "A TV at every chair",
  "Paperless office",
]

function Track({ hidden }: { hidden?: boolean }) {
  return (
    <ul
      className="flex shrink-0 items-center"
      aria-hidden={hidden || undefined}
    >
      {items.map((item) => (
        <li
          key={item}
          className="flex shrink-0 items-center gap-8 whitespace-nowrap pr-8 text-sm text-muted"
        >
          {item}
          <span className="h-1 w-1 rounded-full bg-ember/60" aria-hidden />
        </li>
      ))}
    </ul>
  )
}

export function TrustMarquee() {
  return (
    <div className="border-y border-line bg-background-alt/60 py-4">
      <div className="mask-fade-x flex overflow-hidden">
        {/* Two identical tracks so the -50% translation loops seamlessly. */}
        <div className="flex animate-marquee">
          <Track />
          <Track hidden />
        </div>
      </div>
    </div>
  )
}
