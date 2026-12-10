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
  home: { title: "Gaurikrit — Circular Material Solutions from Natural Resources", description: "Gaurikrit builds a material ecosystem around one natural resource — cow dung — from Prakritik Eco-Paints to Cow-Dung Logs and Bio-Briquettes fuel directions and Eco Utility Products. Circular economy from Khurja, Uttar Pradesh.", canonical: "/" },
  about: { title: "Our Story — Gaurikrit Bio Products", description: "The Gaurikrit story: one natural resource — cow dung — recognised by traditional India, carried into practical contemporary applications: Eco-Paints, fuel directions and utility products. Khurja, District Bulandshahr, Uttar Pradesh.", canonical: "/about/" },
  colours: { title: "Prakritik Paint Colours — Gaurikrit", description: "Explore Gaurikrit Prakritik Paint Signature and Premium shade collections, with interactive wall colour previews.", canonical: "/colours/" },
  contact: { title: "Talk to Gaurikrit — Contact | Gaurikrit Bio Products", description: "Email, phones, address and GSTIN for Gaurikrit Bio Products (OPC) Private Limited. Send an enquiry about Prakritik Distemper, Emulsion, bulk projects, partnerships or Gaushala collaboration.", canonical: "/contact/" },
  downloads: { title: "Downloads — Prakritik Paint Brochure | Gaurikrit", description: "View or download the Prakritik Paint brochure for Distemper and Emulsion.", canonical: "/downloads/" },
  paintCalculator: { title: "Paint Calculator — Estimate Your Project | Gaurikrit", description: "Walk through four quick choices to estimate your Prakritik Paint project. What you are painting, where, which format, and how much wall area. Send the summary to Gaurikrit.", canonical: "/paint-calculator/" },
  products: { title: "Products — Eco-Paints, Biomass & Sustainable Material Solutions | Gaurikrit", description: "The Gaurikrit product ecosystem: Eco-Paints (Distemper and Emulsion, fully documented) plus Cow-Dung Logs (development direction) and Bio-Briquettes and Eco Utility Products (Futureline product directions, not yet in production) — one natural resource, multiple applications.", canonical: "/products/" },
  distemper: { title: "Prakritik Distemper Paint — Cow Dung-Based | Gaurikrit", description: "Prakritik Distemper Paint: cow dung-based, matt finish, 1-20 kg packs, 200 sq.ft.** coverage, Interior & Exterior usage. From Gaurikrit Bio Products, Khurja, Uttar Pradesh.", canonical: "/products/prakritik-distemper/" },
  emulsion: { title: "Prakritik Emulsion Paint — Cow Dung-Based | Gaurikrit", description: "Prakritik Emulsion Paint: cow dung-based, matt finish, 1-20 litre packs, 300 sq.ft.** coverage, Interior & Exterior usage. From Gaurikrit Bio Products, Khurja, Uttar Pradesh.", canonical: "/products/prakritik-emulsion/" },
  sustainability: { title: "Sustainability & Circular Economy — Gaurikrit", description: "Gaurikrit's sustainability framework: circular economy, resource utilisation, qualitative impact areas, applications that replace less sustainable alternatives, rural value creation and the measurement framework.", canonical: "/sustainability/" },
  innovation: { title: "Research & Innovation — Gaurikrit", description: "Gaurikrit's research focus areas: natural coatings, biomass energy, bio-composites, carbon reduction technologies and sustainable building materials — where tradition meets technology.", canonical: "/innovation/" },
  forBusiness: { title: "Partners & Business Enquiries — Gaurikrit", description: "Build with Gaurikrit: distribution, dealership, architecture, contracting, institutional, industrial and sustainability partnerships around the Gaurikrit material ecosystem — Eco-Paints, Cow-Dung Logs, Bio-Briquettes and Eco Utility Products directions.", canonical: "/for-business/" },
  whyPrakritik: { title: "Why Prakritik Paint — An Old Material, Reconsidered | Gaurikrit", description: "Cow dung has been used on Indian walls for generations. Prakritik Paint carries that material into a contemporary paint format. The material, the tradition, the wall.", canonical: "/why-prakritik/" },
  error404: { title: "404 — This wall hasn't been painted yet | Gaurikrit", description: "The page you were looking for has not been painted yet. Return to the Gaurikrit homepage.", canonical: '/' },
};
