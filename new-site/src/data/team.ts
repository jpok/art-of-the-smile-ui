export type TeamMember = {
  name: string
  role: string
  image: string
  bio: string
  credentials?: string[]
  quote?: string
}

export const dentist: TeamMember = {
  name: "Dr. Brock Tekin",
  role: "DMD · Founder",
  image: "/brock-cutout.webp",
  bio: "Dr. Brock F. Tekin is a native of Atlanta. He graduated from the Lovett School in 1987 and maintains close ties with many of his classmates. He obtained a Bachelor of Science from Tulane University in 1991. Dr. Tekin received his dental degree from Tufts University School of Dental Medicine in 1995.",
  credentials: [
    "Tufts University School of Dental Medicine, 1995",
    "Tulane University, B.S. 1991",
    "Invisalign provider since 2007",
  ],
  quote:
    "I've been exposed to a variety of dental offices with attributes of varying degree. I distilled the best elements they had to offer and added my own style and expectations to create a unique dental experience.",
}

export const team: TeamMember[] = [
  {
    name: "Jore",
    role: "Office Manager",
    image: "/jore-cutout.webp",
    bio: "Jore truly has a passion for making people smile. She has spent the last ten years helping people achieve the smile of their dreams. Her expertise spans from dental assisting to practice management. She prides herself on providing the best patient care possible by making each patient feel appreciated and comfortable. She was born and raised in Southwest Atlanta and is the mother of 17-year-old Chloe. Her spare time is spent attending Chloe's varsity and AAU basketball games, cooking for her family, and watching the Georgia Bulldogs. Jore is very active in her community, living by the mantra \"To whom much is given, much is required.\"",
  },
  {
    name: "Christina",
    role: "Dental Hygienist",
    image: "/christina-cutout.webp",
    bio: "Originally from Mississippi, Christina moved to Atlanta in 2017. Graduating in 2002 from The University of Mississippi Medical Center with a Bachelor's in Dental Hygiene, Christina brings over 20 years of experience to our team. She truly enjoys educating patients about their oral health and making them feel cared for and comfortable while being treated. During her leisure time, Christina enjoys spending time with family, friends and her fur babies. She also enjoys traveling, cooking, dining at the many restaurants Atlanta has to offer and going to church.",
  },
  {
    name: "Sterling",
    role: "Dental Assistant",
    image: "/sterling-cutout.webp",
    bio: "Originally from San Diego and Tampa, Sterling has been in Atlanta since 1996. She received a pre-nursing degree from Gainesville State and moved to Buckhead thereafter. She worked in oral surgery for five years before joining Dr. Tekin's team at Art of the Smile. Sterling enjoys watching football, trying new restaurants and spending time with friends and her family who reside in Hilton Head.",
  },
  {
    name: "Evelina",
    role: "Practice Administrator",
    image: "/evelina-cutout.webp",
    bio: "Evelina is originally from Hoboken, New Jersey. She moved to Atlanta in 2012 after graduating from Kean University with a Bachelor's in Business Administration. She joins our team with 7 years of experience managing dental practices. She loves to spend time with her 11-year-old twins Lilly and Lina. On her time off she enjoys traveling, going to concerts and volunteering at her church.",
  },
]
