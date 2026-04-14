export const navigationLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
] as const;

export const houseModels = [
  {
    slug: "alexandra",
    title: "Alexandra",
    image: "/images/house-models/ALEXANDRA.jpg",
    description:
      "A sophisticated family home with airy living spaces, elegant street presence, and comfortable private rooms.",
    details: ["3 Bedrooms", "3 Bathrooms", "Premium facade"],
    ctaLabel: "View Model",
    status: "Available",
    intro: "A premium two-storey model designed for families who want elegance, space, and a more distinguished residential feel.",
    overview:
      "Athena brings together a polished facade, generous living areas, and a layout well-suited for growing families who value comfort and presence.",
    specs: [
      { label: "Lot Area", value: "165 sqm" },
      { label: "Floor Area", value: "139 sqm" },
      { label: "Levels", value: "2 Storeys" },
    ],
    highlights: [
      "Spacious family-oriented living and dining zones",
      "Strong exterior character with premium curb appeal",
      "Well-balanced bedroom and bath configuration",
    ],
    floorPlan: {
      image: "/images/floorplan/Alexandra-floor-plan.png",
      floors: [
        {
          level: "1st Floor",
          rooms: ["Living & Dining Room", "Utility Area", "Kitchen", "Lanai", "Carport", "Maid's Room", "Toilet & Bath"],
        },
        {
          level: "2nd Floor",
          rooms: ["Bedroom 1", "Bedroom 2", "Master's Bedroom", "2 Toilet and Bath", "Family Area"],
        },
      ],
    },
  },
  {
    slug: "andrea",
    title: "Andrea",
    image: "/images/house-models/ANDREA.jpg",
    description:
      "A refined contemporary layout designed for growing households that want style, flow, and everyday practicality.",
    details: ["3 Bedrooms", "2 Bathrooms", "Open-plan living"],
    ctaLabel: "View Model",
    status: "Few Units",
    intro: "A contemporary model for buyers seeking a warm modern home with practical flow and a cleaner everyday layout.",
    overview:
      "Samantha is crafted for comfortable day-to-day living, combining functional circulation, bright interiors, and family-ready spaces in one elegant plan.",
    specs: [
      { label: "Lot Area", value: "88 sqm" },
      { label: "Floor Area", value: "86 sqm" },
      { label: "Levels", value: "2 Storeys" },
    ],
    highlights: [
      "Modern facade with fresh and airy proportions",
      "Open-plan common spaces for better movement",
      "Ideal fit for practical family living",
    ],
    floorPlan: {
      image: "/images/floorplan/Andrea-floor-plan.png",
      floors: [
        {
          level: "1st Floor",
          rooms: ["Living & Dining Room", "Kitchen", "Toilet & Bath", "Carport"],
        },
        {
          level: "2nd Floor",
          rooms: ["Bedroom 1", "Bedroom 2", "Master's Bedroom", "Toilet & Bath"],
        },
      ],
    },
  },
  {
    slug: "selene",
    title: "Selene",
    image: "/images/house-models/SELENE.jpg",
    description:
      "A warm, modern residence with balanced proportions and a welcoming layout for relaxed residential living.",
    details: ["3 Bedrooms", "2 Bathrooms", "Natural light focus"],
    ctaLabel: "View Model",
    status: "Sold Out",
    intro: "A sought-after model that blends comfort, natural light, and modern proportions into a relaxed family home.",
    overview:
      "Selene offers a bright residential atmosphere with balanced spaces and a gentle architectural character that appealed strongly to buyers.",
    specs: [
      { label: "Lot Area", value: "110 sqm" },
      { label: "Floor Area", value: "94 sqm" },
      { label: "Levels", value: "2 Storeys" },
    ],
    highlights: [
      "Light-filled spaces with a welcoming layout",
      "Balanced room arrangement for daily comfort",
      "A proven favorite among Bel-Air buyers",
    ],
    floorPlan: {
      image: "/images/floorplan/Selene-floor-plan.png",
      floors: [
        {
          level: "1st Floor",
          rooms: ["Living & Dining Room", "Kitchen", "Lanai", "Toilet & Bath", "Carport"],
        },
        {
          level: "2nd Floor",
          rooms: ["Bedroom 1", "Bedroom 2", "Master's Bedroom", "Toilet & Bath"],
        },
      ],
    },
  },
  {
    slug: "athena",
    title: "Athena",
    image: "/images/house-models/ATHENA.png",
    description:
      "A premium two-storey model designed for families who want elegance, space, and a more distinguished residential feel.",
    details: ["3 Bedrooms", "3 Bathrooms", "Premium facade"],
    ctaLabel: "View Model",
    status: "Available",
    intro: "A premium two-storey model designed for families who want elegance, space, and a more distinguished residential feel.",
    overview:
      "Athena brings together a polished facade, generous living areas, and a layout well-suited for growing families who value comfort and presence.",
    specs: [
      { label: "Lot Area", value: "165 sqm" },
      { label: "Floor Area", value: "139 sqm" },
      { label: "Levels", value: "2 Storeys" },
    ],
    highlights: [
      "Spacious family-oriented living and dining zones",
      "Strong exterior character with premium curb appeal",
      "Well-balanced bedroom and bath configuration",
    ],
    floorPlan: {
      image: "/images/floorplan/Athena-floor-plan.png",
      floors: [
        {
          level: "1st Floor",
          rooms: ["Living & Dining Room", "Utility Area", "Kitchen", "Lanai", "Carport", "Maid's Room", "Toilet & Bath"],
        },
        {
          level: "2nd Floor",
          rooms: ["Bedroom 1", "Bedroom 2", "Master's Bedroom", "2 Toilet and Bath", "Family Area"],
        },
      ],
    },
  },
  {
    slug: "samantha",
    title: "Samantha",
    image: "/images/house-models/SAMANTHA.png",
    description:
      "A contemporary model for buyers seeking a warm modern home with practical flow and a cleaner everyday layout.",
    details: ["3 Bedrooms", "2 Bathrooms", "Open-plan living"],
    ctaLabel: "View Model",
    status: "Few Units",
    intro: "A contemporary model for buyers seeking a warm modern home with practical flow and a cleaner everyday layout.",
    overview:
      "Samantha is crafted for comfortable day-to-day living, combining functional circulation, bright interiors, and family-ready spaces in one elegant plan.",
    specs: [
      { label: "Lot Area", value: "120 sqm" },
      { label: "Floor Area", value: "101 sqm" },
      { label: "Levels", value: "2 Storeys" },
    ],
    highlights: [
      "Modern facade with fresh and airy proportions",
      "Open-plan common spaces for better movement",
      "Ideal fit for practical family living",
    ],
    floorPlan: {
      image: "/images/floorplan/Samantha-floor-plan.png",
      floors: [
        {
          level: "1st Floor",
          rooms: ["Living & Dining Room", "Kitchen", "Lanai", "Toilet & Bath", "Carport"],
        },
        {
          level: "2nd Floor",
          rooms: ["Bedroom 1", "Bedroom 2", "Master's Bedroom", "Toilet & Bath", "Family Area"],
        },
      ],
    },
  },
] as const;

export const modelDropdownLinks = houseModels.map((model) => ({
  label: model.title,
  href: `/models/${model.slug}`,
}));

export const amenities = [
  {
    title: "Clubhouse",
    image: "/images/Amenities/club-house.png",
    description:
      "A welcoming shared venue for private gatherings, homeowner events, and quiet weekend socials.",
  },
  {
    title: "Swimming Pool",
    image: "/images/Amenities/swimming-pool.png",
    description:
      "A resort-inspired pool area that adds a sense of leisure and everyday escape within the community.",
  },
  {
    title: "Basketball Court",
    image: "/images/Amenities/basketball-court.png",
    description:
      "An active recreation space built for community play, fitness, and family-friendly outdoor energy.",
  },
  {
    title: "Park & Open Spaces",
    image: "/images/Amenities/Park.jpg",
    description:
      "Landscaped green areas designed for walking, play, quiet downtime, and a more breathable neighborhood feel.",
  },
] as const;

export const nearbyFacilities = [
  {
    title: "SM City Lipa",
    category: "Retail & lifestyle",
    image: "/images/nearby-facilities/sm-lipa.png",
    description: "Shopping, dining, and entertainment are conveniently within reach for everyday living.",
  },
  {
    title: "Lipa Medix Medical Center",
    category: "Healthcare",
    image: "/images/nearby-facilities/lipa-medix-hospital.webp",
    description: "Trusted medical care and emergency services nearby for added peace of mind.",
  },
  {
    title: "Batangas State University",
    category: "Education",
    image: "/images/nearby-facilities/batangas-university.png",
    description: "Access to a respected academic institution adds long-term value and convenience.",
  },
  {
    title: "STI Lipa",
    category: "Education",
    image: "/images/nearby-facilities/sti lipa.jpg",
    description: "A nearby learning hub that supports students and professionals in the area.",
  },
  {
    title: "Parish Church",
    category: "Community",
    image: "/images/nearby-facilities/church.jpg",
    description: "A familiar spiritual and community landmark within easy access from the development.",
  },
] as const;

export const partnerLogos = [
  {
    name: "Bel-Air Developments",
    logo: "/images/logo.png",
  },
  {
    name: "Premier Realty Group",
    logo: "/images/logo.png",
  },
  {
    name: "Urban Living Partners",
    logo: "/images/logo.png",
  },
  {
    name: "Trusted Home Finance",
    logo: "/images/logo.png",
  },
] as const;

export const aboutSlides = [
  {
    image: "/images/hero-pic.jpg",
    alt: "Bel-Air Residences aerial community view",
  },
  {
    image: "/images/Amenities/club-house.png",
    alt: "Bel-Air Residences clubhouse",
  },
  {
    image: "/images/Amenities/swimming-pool.png",
    alt: "Bel-Air Residences swimming pool",
  },
  {
    image: "/images/Amenities/basketball-court.png",
    alt: "Bel-Air Residences basketball court",
  },
] as const;

export const aboutReasons = [
  {
    title: "Value-for-money home investment",
    description: "Affordable quality with long-term lifestyle value and promising appreciation.",
  },
  {
    title: "Excellent location",
    description: "Close to schools, commercial establishments, hospitals, and city access routes.",
  },
  {
    title: "Gated community with amenities",
    description: "Clubhouse, swimming pool, play areas, basketball court, and landscaped spaces.",
  },
  {
    title: "Flexible payment options",
    description: "Designed to be more attainable for families planning their ideal home purchase.",
  },
] as const;

export const contactDetails = [
  { label: "Sales Office", value: "Bel-Air Residences, Lipa City, Batangas" },
  { label: "Phone", value: "+63 917 123 4567" },
  { label: "Email", value: "sales@belairresidences.com" },
] as const;

export const footerLinks = [
  { label: "About", href: "#about" },
  { label: "House Models", href: "#house-models" },
  { label: "Amenities", href: "#amenities" },
  { label: "Location", href: "#site-location" },
  { label: "Contact", href: "#contact" },
] as const;

export type HouseModel = (typeof houseModels)[number];

export function getHouseModelBySlug(slug: string) {
  return houseModels.find((model) => model.slug === slug);
}
