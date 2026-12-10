/**
 * Per-page SEO metadata — ported from the previous PHP build page templates.
 * Titles/descriptions are the exact production strings.
 */
export interface PageMetaInfo {
  title: string;
  description: string;
  canonical: string;
}

export const PAGE_META: Record<string, PageMetaInfo> = {
  home: { title: "Gaurikrit — Circular Material Solutions from Natural Resources", description: "Gaurikrit builds a material ecosystem around one natural resource — cow dung — from Prakritik Eco-Paints to Cow-Dung Logs, Bio-Briquettes fuel and Eco Utility Products. Circular economy from Khurja, Uttar Pradesh.", canonical: "/" },
  about: { title: "Our Story — When Reverence Becomes Responsibility | Gaurikrit", description: "The Gaurikrit story: when reverence becomes responsibility. A story of compassion, circularity and a sustainable India — transforming cow dung into sustainable products while restoring the dignity of Gau Mata.", canonical: "/about/" },
  colours: { title: "Prakritik Paint Colours — Gaurikrit", description: "Explore Gaurikrit Prakritik Paint Signature and Premium shade collections, with interactive wall colour previews.", canonical: "/colours/" },
  contact: { title: "Talk to Gaurikrit — Contact | Gaurikrit Bio Products", description: "Email, phones, address and GSTIN for Gaurikrit Bio Products (OPC) Private Limited. Send an enquiry about Eco-Paints, Prakritik Distemper or Emulsion, Cow-Dung Logs, Bio-Briquettes, utility directions, bulk projects, partnerships or Gaushala collaboration.", canonical: "/contact/" },
  downloads: { title: "Downloads — Prakritik Paint Brochure | Gaurikrit", description: "View or download the Prakritik Paint brochure for Distemper and Emulsion.", canonical: "/downloads/" },
  paintCalculator: { title: "Painting Calculator — Plan Your Paint Requirement | Gaurikrit", description: "Walk through four quick choices to estimate your Prakritik Paint project. What you are painting, where, which format, and how much wall area. Send the summary to Gaurikrit.", canonical: "/paint-calculator/" },
  products: { title: "Products — Eco-Paints, Biomass & Sustainable Material Solutions | Gaurikrit", description: "The Gaurikrit product ecosystem: Eco-Paints (Distemper and Emulsion, fully documented) plus Cow-Dung Logs, Bio-Briquettes and Utility Product development directions — one natural resource, multiple applications.", canonical: "/products/" },
  distemper: { title: "Prakritik Distemper Paint — Cow Dung-Based | Gaurikrit", description: "Prakritik Distemper Paint: cow dung-based, matt finish, 1-20 kg packs, 200 sq.ft.** coverage, Interior & Exterior usage. From Gaurikrit Bio Products, Khurja, Uttar Pradesh.", canonical: "/products/prakritik-distemper/" },
  emulsion: { title: "Prakritik Emulsion Paint — Cow Dung-Based | Gaurikrit", description: "Prakritik Emulsion Paint: cow dung-based, matt finish, 1-20 litre packs, 300 sq.ft.** coverage, Interior & Exterior usage. From Gaurikrit Bio Products, Khurja, Uttar Pradesh.", canonical: "/products/prakritik-emulsion/" },
  sustainability: { title: "Sustainability & Circular Economy — Gaurikrit", description: "Gaurikrit's sustainability framework: circular material direction, resource utilisation, qualitative impact areas, application directions, rural value creation and the measurement framework.", canonical: "/sustainability/" },
  whyPrakritik: { title: "Why Prakritik Paint — An Old Material, Reconsidered | Gaurikrit", description: "Cow dung has been used on Indian walls for generations. Prakritik Paint carries that material into a contemporary paint format. The material, the tradition, the wall.", canonical: "/why-prakritik/" },
  error404: { title: "404 — This wall hasn't been painted yet | Gaurikrit", description: "The page you were looking for has not been painted yet. Return to the Gaurikrit homepage.", canonical: '/' },
};
