export interface LawnService {
  id: string;
  title: string;
  description: string;
  image: string;
  iconName:
    | "Scissors"
    | "Layers"
    | "Leaf"
    | "Sprout"
    | "Trees"
    | "Shovel"
    | "Sun"
    | "Sparkles";
}

export interface GalleryPhoto {
  id: string;
  title: string;
  category: string;
  image: string;
}

export interface FaqEntry {
  question: string;
  answer: string;
}

export const BUSINESS_INFO = {
  name: "Lawncare Done Wright",
  tagline: "Crisp Cuts. Lasting Curb Appeal.",
  serviceArea: "Richmond, VA and surrounding counties",
  phoneDisplay: "1 800-555-0194",
  phoneHref: "tel:18005550194",
  email: "quotes@lawncaredonewright.example",
  emailHref: "mailto:quotes@lawncaredonewright.example",
};

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Our Work", href: "#gallery" },
  { label: "Reviews", href: "#reviews" },
  { label: "Contact", href: "#contact" },
];

export const SERVICES: LawnService[] = [
  {
    id: "mowing-edging",
    title: "Precision Mowing & Edging",
    description:
      "Even stripe patterns, crisp walkway and driveway edging, and clean deck blowing on every visit.",
    image:
      "https://images.unsplash.com/photo-1558904541-efa843a96f01?auto=format&fit=crop&w=900&q=80",
    iconName: "Scissors",
  },
  {
    id: "mulching",
    title: "Bed Edging & Mulching",
    description:
      "Freshly cut landscape borders and uniform hardwood or dark mulch for moisture retention.",
    image:
      "https://images.unsplash.com/photo-1592419044706-39796d40f98c?auto=format&fit=crop&w=900&q=80",
    iconName: "Layers",
  },
  {
    id: "seasonal-cleanup",
    title: "Spring & Fall Cleanups",
    description:
      "Thorough leaf removal, branch clearing, and bed resets to prepare turf for changing seasons.",
    image:
      "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&w=900&q=80",
    iconName: "Leaf",
  },
  {
    id: "aeration-seeding",
    title: "Aeration & Overseeding",
    description:
      "Core aeration to relieve compacted soil paired with targeted overseeding for thicker turf.",
    image:
      "https://images.unsplash.com/photo-1598902108854-10e335adac99?auto=format&fit=crop&w=900&q=80",
    iconName: "Sprout",
  },
  {
    id: "trimming",
    title: "Shrub & Hedge Trimming",
    description:
      "Balanced shaping for ornamental shrubs, foundation hedges, and sightlines around entryways.",
    image:
      "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=900&q=80",
    iconName: "Trees",
  },
  {
    id: "grading-prep",
    title: "Soil Prep & Spot Grading",
    description:
      "Leveling low spots, dressing bare patches, and preparing yard zones for new plantings.",
    image:
      "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=900&q=80",
    iconName: "Shovel",
  },
  {
    id: "recurring-care",
    title: "Weekly & Bi-Weekly Plans",
    description:
      "Dependable recurring schedules so your property stays photo-ready without weekend chores.",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80",
    iconName: "Sun",
  },
  {
    id: "property-reset",
    title: "Commercial & Listing Resets",
    description:
      "One-time property polish for storefronts, HOAs, events, and real-estate showings.",
    image:
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=900&q=80",
    iconName: "Sparkles",
  },
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: "g1",
    title: "Estate Front Lawn & Stripes",
    category: "Representative Placeholder",
    image:
      "https://images.unsplash.com/photo-1558904541-efa843a96f01?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "g2",
    title: "Defined Garden Borders",
    category: "Representative Placeholder",
    image:
      "https://images.unsplash.com/photo-1592419044706-39796d40f98c?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "g3",
    title: "Trimmed Foundation Greenery",
    category: "Representative Placeholder",
    image:
      "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "g4",
    title: "Sunlit Courtyard & Walkways",
    category: "Representative Placeholder",
    image:
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "g5",
    title: "Healthy Turf & Soil Care",
    category: "Representative Placeholder",
    image:
      "https://images.unsplash.com/photo-1598902108854-10e335adac99?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "g6",
    title: "Clean Commercial Grounds",
    category: "Representative Placeholder",
    image:
      "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=900&q=80",
  },
];

export const PROCESS_STEPS = [
  {
    step: "01",
    title: "Request an Estimate",
    description: "Share your property size, goals, and preferred services.",
  },
  {
    step: "02",
    title: "Walkthrough & Scope",
    description: "Confirm mowing height, bed edges, and seasonal priorities.",
  },
  {
    step: "03",
    title: "Scheduled Service",
    description: "Consistent arrival windows with commercial-grade equipment.",
  },
  {
    step: "04",
    title: "Crisp Finish",
    description: "Blown-off walks, sharp lines, and effortless curb appeal.",
  },
];

export const FAQ_ENTRIES: FaqEntry[] = [
  {
    question: "What lawn care services do you provide?",
    answer:
      "We cover mowing and edging, bed mulching, spring and fall cleanups, aeration and overseeding, shrub trimming, spot grading, recurring plans, and listing resets.",
  },
  {
    question: "Do you service both residential and commercial properties?",
    answer:
      "Yes. We maintain private homes, rental properties, storefronts, and small commercial grounds across Richmond, VA and surrounding counties.",
  },
  {
    question: "Can I book a one-time cleanup before an event?",
    answer:
      "Yes. One-time resets and seasonal cleanups can be requested alongside recurring weekly or bi-weekly maintenance.",
  },
  {
    question: "How do I get a quote without waiting on a callback?",
    answer:
      "Use the email quote button or contact details in the service area section to reach us directly.",
  },
];