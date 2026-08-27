export type ComparisonPair = {
  before: string
  after: string
  /** Width / height of the source pair, used to reserve space before the images load. */
  aspect: number
}

export type Procedure = {
  slug: string
  name: string
  headline: string
  summary: string
  /** Short marketing facts surfaced as chips on the card and detail page. */
  facts: { label: string; value: string }[]
  image: string
  imageAlt: string
  imageFit?: "cover" | "contain"
  accent: "ember" | "azure"
  highlights?: string[]
  sections: { title: string; body: string }[]
  gallery?: ComparisonPair[]
  /** For results that ship as one pre-composed before/after photograph. */
  singleComparison?: { src: string; alt: string; caption: string; aspect: number }
}

export const procedures: Procedure[] = [
  {
    slug: "invisalign",
    name: "Invisalign",
    headline: "Straighter teeth, without announcing it to the room",
    summary:
      "A series of clear, removable aligners that move your teeth week by week. We have been an Invisalign provider since 2007.",
    facts: [
      { label: "Treatment time", value: "9–15 months" },
      { label: "Check-ins", value: "Every 8 weeks" },
      { label: "Provider since", value: "2007" },
    ],
    image: "/invisalign-woman-cutout.webp",
    imageAlt: "Patient holding a clear Invisalign aligner",
    imageFit: "contain",
    accent: "azure",
    highlights: [
      "Clear and removable — eat and drink whatever you like",
      "No metal brackets or wires to abrade your cheeks",
      "Preview your finished smile before you begin",
    ],
    sections: [
      {
        title: "What is it?",
        body: "Invisalign uses a series of clear, removable aligners. You can smile more during treatment as well as after. Invisalign is made with 3-D computer imaging technology and has been proven effective.",
      },
      {
        title: "Why would I want it?",
        body: "Not only are the aligners clear, they are removable, so you can eat and drink what you want while in treatment. Plus, brushing and flossing are no problem. They are also comfortable, with no metal to cause mouth abrasions during treatment. And no metal and wires usually means you spend less time in your doctor's office getting adjustments. Invisalign also allows you to view your own virtual treatment plan when you start, so you can see how your straight teeth will look when your treatment is complete.",
      },
      {
        title: "How does it work?",
        body: "You wear each set of aligners for a week, removing them only to eat, drink, brush, and floss. As you replace each aligner with the next in the series, your teeth will move — little by little, week by week — until they have straightened to the final position Dr. Tekin has prescribed. You'll visit Dr. Tekin about once every 8 weeks to ensure that your treatment is progressing as planned. Total treatment time averages 9–15 months and the average number of aligners worn during treatment is between 18 and 30, but both will vary from case to case.",
      },
    ],
    gallery: [
      { before: "/inv-before.webp", after: "/inv-after.webp", aspect: 1.31 },
      { before: "/inv-before-1.webp", after: "/inv-after-1.webp", aspect: 1.32 },
    ],
  },
  {
    slug: "veneers",
    name: "Porcelain Veneers",
    headline: "Instant orthodontics, completed in two visits",
    summary:
      "Porcelain veneers repair chips, cracks, discoloration and gaps with one of the most natural looking procedures in dentistry today.",
    facts: [
      { label: "Visits", value: "2" },
      { label: "Also known as", value: "Instant orthodontics" },
      { label: "Invasiveness", value: "Minimal" },
    ],
    image: "/veneer-after.webp",
    imageAlt: "Close-up of a smile restored with porcelain veneers",
    accent: "ember",
    highlights: [
      "Closes gaps and corrects chips without braces",
      "Relatively non-invasive compared to crowns",
      "Colour matched to the rest of your smile",
    ],
    sections: [
      {
        title: "An amazing solution for smile imperfections",
        body: "Porcelain veneers offer an amazing solution for all kinds of smile imperfections. Veneers can repair chips, cracks, discoloration, and close gaps with one of the most natural looking dental procedures offered today. They offer a relatively noninvasive way to enhance your smile's appearance tremendously.",
      },
      {
        title: "Why they're called instant orthodontics",
        body: "Completed in just 2 visits, cosmetic veneers are often referred to as \"instant orthodontics\" because they can provide the look of a perfectly straightened smile without the long wait of braces.",
      },
    ],
    gallery: [
      { before: "/veneer-before.webp", after: "/veneer-after.webp", aspect: 2.39 },
      { before: "/veneer-before-1.webp", after: "/veneer-after-1.webp", aspect: 1.8 },
      { before: "/veneer-before-2.webp", after: "/veneer-after-2.webp", aspect: 2.5 },
      { before: "/veneer-before-3.webp", after: "/veneer-after-3.webp", aspect: 2.22 },
      { before: "/veneer-before-4.webp", after: "/veneer-after-4.webp", aspect: 2.2 },
      { before: "/veneer-before-5.webp", after: "/veneer-after-5.webp", aspect: 1.9 },
      { before: "/veneer-before-6.webp", after: "/veneer-after-6.webp", aspect: 2.02 },
      { before: "/veneer-before-7.webp", after: "/veneer-after-7.webp", aspect: 1.96 },
      { before: "/veneer-before-10.webp", after: "/veneer-after-10.webp", aspect: 2.1 },
      { before: "/veneer-before-11.webp", after: "/veneer-after-11.webp", aspect: 2.2 },
    ],
  },
  {
    slug: "implants",
    name: "Dental Implants",
    headline: "A replacement tooth that behaves like the original",
    summary:
      "After a dental implant is placed surgically, an implant crown is seated and, presto: new tooth.",
    facts: [
      { label: "Dr. Tekin's role", value: "Restoration" },
      { label: "Surgical partners", value: "Oral surgeons & periodontists" },
      { label: "Starts with", value: "A consultation" },
    ],
    image: "/implants-after.webp",
    imageAlt: "Smile restored with a dental implant crown",
    accent: "ember",
    sections: [
      {
        title: "How the process works",
        body: "Dr. Tekin restores dental implants. He has great working relationships with oral surgeons and periodontists to help in the process. Schedule a cosmetic dentistry consultation with Dr. Tekin to discuss your dental implant options.",
      },
    ],
    gallery: [
      { before: "/implants-before.webp", after: "/implants-after.webp", aspect: 1.58 },
      { before: "/implants-before-1.webp", after: "/implants-after-1.webp", aspect: 2.22 },
    ],
  },
  {
    slug: "crowns",
    name: "All-Ceramic Crowns",
    headline: "Metal-free crowns that catch the light like enamel",
    summary:
      "The most beautiful and realistic looking crown is an all-ceramic crown — which is why this is a metal-less practice.",
    facts: [
      { label: "Material", value: "All-ceramic" },
      { label: "Metal used", value: "None" },
      { label: "Grey gum lines", value: "Never" },
    ],
    image: "/crown-after.webp",
    imageAlt: "Smile restored with all-ceramic crowns",
    accent: "ember",
    highlights: [
      "Some people have metal allergies",
      "Metals blacken with time, and are unattractive",
      "Black metal must be opaqued to hide its colour, so natural looking translucency is very difficult to achieve",
      "Black lines are often visible at the gum line at the crown's edge",
    ],
    sections: [
      {
        title: "Committed to 21st century dentistry",
        body: "Dr. Tekin and his staff at Art of the Smile are committed to providing state-of-the-art, 21st century dentistry, and in doing so, move towards practicing metal-less dentistry.",
      },
    ],
    gallery: [
      { before: "/crown-before.webp", after: "/crown-after.webp", aspect: 1.81 },
      { before: "/crown-before-1.webp", after: "/crown-after-1.webp", aspect: 2.0 },
      { before: "/crown-before-2.webp", after: "/crown-after-2.webp", aspect: 2.3 },
      { before: "/crown-before-3.webp", after: "/crown-after-3.webp", aspect: 1.81 },
    ],
  },
  {
    slug: "whitening",
    name: "Teeth Whitening",
    headline: "When pearly whites turn pearly off-white",
    summary:
      "In-office or take-home whitening. It's a matter of concentration and duration — and it works.",
    facts: [
      { label: "Options", value: "In-office & take-home" },
      { label: "Photos", value: "Unretouched patients" },
      { label: "Results", value: "You will get them" },
    ],
    image: "/teeth-whitening.webp",
    imageAlt: "Before and after comparison of professionally whitened teeth",
    accent: "azure",
    sections: [
      {
        title: "A note from Dr. Tekin",
        body: "Typically patients bleach upper and lower teeth at the same time — so \"before / after\" photos can be misleading (photos taken weeks apart with different lighting). I like these pictures because there is a direct comparison with a point of reference. These are our actual patients with no digital photo enhancements other than sizing.",
      },
      {
        title: "The bottom line",
        body: "Teeth whitening works. It's a matter of concentration and duration. You will get results.",
      },
    ],
    singleComparison: {
      src: "/teeth-whitening.webp",
      alt: "A single photograph showing whitened upper teeth beside untreated lower teeth",
      caption:
        "One photograph, one lighting setup: the treated arch beside the untreated arch.",
      aspect: 1.5,
    },
  },
  {
    slug: "cleanings",
    name: "Cleanings & Prevention",
    headline: "Homecare + checkups + treatment = a happy smile",
    summary:
      "We help patients build a healthy foundation for teeth and gums through home-care, regular cleanings and check-ups.",
    facts: [
      { label: "Insurance", value: "Many plans accepted" },
      { label: "Financing", value: "Flexible options" },
      { label: "Adult fluoride", value: "Recommended" },
    ],
    image: "/cleaning.webp",
    imageAlt: "A hygienist at Art of the Smile treating a patient",
    accent: "azure",
    highlights: ["Home-care", "Regular cleanings", "Check-ups"],
    sections: [
      {
        title: "Invest in your smile",
        body: "Remember, you've got to invest in your smile if you want to keep it healthy. We accept a variety of insurance plans and also offer flexible financing to fit treatments into your budget comfortably.",
      },
      {
        title: "Fluoride for adults",
        body: "Consumption of fluoride-free bottled water is just one reason cavities are on the rise for the first time since the 1970s. Adult fluoride treatments at your cleaning appointments are a must to fortify your teeth.",
      },
    ],
  },
  {
    slug: "fillings",
    name: "White Fillings",
    headline: "Composite fillings, chemically bonded to the tooth",
    summary:
      "White composite fillings stop harmful bacteria from spreading and damaging precious enamel — no metal, ever.",
    facts: [
      { label: "Material", value: "White composite" },
      { label: "Also called", value: "Bonding" },
      { label: "Replaces", value: "Old metal fillings" },
    ],
    image: "/filling-after-1.webp",
    imageAlt: "Tooth restored with a white composite filling",
    accent: "ember",
    sections: [
      {
        title: "Why white composite",
        body: "Dr. Tekin only offers white composite fillings for the treatment of cavities or to replace some older, outdated metal fillings. Because white fillings are chemically bonded to a tooth, they are sometimes referred to as \"bonding\".",
      },
    ],
    gallery: [
      { before: "/filling-before-1.webp", after: "/filling-after-1.webp", aspect: 1.23 },
    ],
  },
  {
    slug: "contouring",
    name: "Enamel Contouring",
    headline: "Subtle reshaping, no anaesthesia, no downtime",
    summary:
      "If your teeth are healthy but could use a little reshaping, enamel contouring is a safe and gentle refinement.",
    facts: [
      { label: "Anaesthesia", value: "None" },
      { label: "Downtime", value: "None" },
      { label: "Appointment", value: "Quick" },
    ],
    image: "/bonding.webp",
    imageAlt: "Close-up of teeth refined with enamel contouring",
    imageFit: "contain",
    accent: "ember",
    sections: [
      {
        title: "A more youthful look",
        body: "Enamel contouring provides subtle refinements to your natural teeth for a more youthful look. Dr. Tekin can perform enamel contouring with very little preparation in a quick appointment.",
      },
      {
        title: "What it can fix",
        body: "The tooth reshaping process is easy on teeth, and there's no anesthesia or downtime. This instant treatment can fix a variety of problems, including cracks, chips, rough surfaces, overlapping, and uneven alignment. Tooth reshaping, or contouring, can even be used on multiple teeth to create a smile that looks like it has been straightened with braces.",
      },
    ],
  },
]

export const getProcedure = (slug: string) =>
  procedures.find((procedure) => procedure.slug === slug)

/** Every before/after pair across the practice, for the homepage results reel. */
export const allComparisons = procedures.flatMap((procedure) =>
  (procedure.gallery ?? []).map((pair) => ({
    ...pair,
    procedure: procedure.name,
    slug: procedure.slug,
  }))
)
