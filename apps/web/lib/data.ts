export const products = [
  {
    id: "serum",
    name: "Glass Skin Peptide Serum",
    slug: "glass-skin-peptide-serum",
    price: 42,
    compareAtPrice: 58,
    rating: 4.8,
    stock: 34,
    badge: "AI match",
    image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=1200&auto=format&fit=crop",
    tags: ["Barrier repair", "Dewy", "Peptides"],
    description: "A luminous peptide serum for dewy barrier support, fine line care, and makeup-ready skin."
  },
  {
    id: "lip",
    name: "Velvet Matte Lip Cloud",
    slug: "velvet-matte-lip-cloud",
    price: 24,
    compareAtPrice: 29,
    rating: 4.7,
    stock: 18,
    badge: "Creator viral",
    image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?q=80&w=1200&auto=format&fit=crop",
    tags: ["Shade finder", "Transfer soft", "Hydrating"],
    description: "A soft-focus lip color with hydrating wear, transfer resistance, and creator-approved shades."
  },
  {
    id: "palette",
    name: "Golden Hour Glow Palette",
    slug: "golden-hour-glow-palette",
    price: 52,
    compareAtPrice: 64,
    rating: 4.9,
    stock: 7,
    badge: "Only 7 left",
    image: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?q=80&w=1200&auto=format&fit=crop",
    tags: ["Complete look", "Bundle", "Flash sale"],
    description: "A travel-ready face palette with blush, bronzer, and champagne glow made for quick routines."
  }
];

export const services = [
  {
    id: "bridal",
    title: "Bridal Soft Glam Package",
    price: 380,
    rating: 4.9,
    duration: "3h",
    mode: "Studio + home",
    provider: "Nora Atelier",
    image: "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?q=80&w=1200&auto=format&fit=crop"
  },
  {
    id: "skin",
    title: "AI Skin Routine Consultation",
    price: 68,
    rating: 4.8,
    duration: "45m",
    mode: "Video",
    provider: "Skin Lab Pro",
    image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?q=80&w=1200&auto=format&fit=crop"
  },
  {
    id: "nails",
    title: "Luxury Gel Manicure",
    price: 92,
    rating: 4.7,
    duration: "75m",
    mode: "Home service",
    provider: "Gloss Haus",
    image: "https://images.unsplash.com/photo-1604654894610-df63bc536371?q=80&w=1200&auto=format&fit=crop"
  }
];

export const dashboards = {
  seller: [
    ["Revenue", "$42.6k", "+18.4%"],
    ["Live stock sync", "98.7%", "3 low-stock alerts"],
    ["Affiliate GMV", "$13.8k", "Maya Glow leading"],
    ["Ad ROAS", "4.2x", "Lip Cloud campaign"]
  ],
  provider: [
    ["Bookings", "86", "+12 this week"],
    ["Earnings", "$18.9k", "+9.1%"],
    ["Utilization", "74%", "Fri-Sun peak"],
    ["Reviews", "4.9", "74 verified"]
  ],
  influencer: [
    ["Commission", "$7.4k", "+31%"],
    ["Live viewers", "12.8k", "Sunday drop"],
    ["Conversion", "8.6%", "Lip Cloud"],
    ["Followers", "184k", "+5.2k"]
  ],
  admin: [
    ["GMV", "$284.9k", "+22%"],
    ["Take rate", "13.5%", "stable"],
    ["Fraud risk", "12", "low"],
    ["Pending KYC", "19", "needs review"]
  ]
};
