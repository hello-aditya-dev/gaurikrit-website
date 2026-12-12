/**
 * Per-page SEO metadata — ported from the previous PHP build page templates.
 * V110: all descriptions trimmed to ≤160 characters (Google SERP display
 * limit) — same facts, shorter sentences.
 */
export interface PageMetaInfo {
  title: string;
  description: string;
  canonical: string;
}

export const PAGE_META: Record<string, PageMetaInfo> = {
  home: { title: "Gaurikrit — Circular Material Solutions from Natural Resources", description: "Gaurikrit builds a material ecosystem around cow dung — Prakritik Eco-Paints, Cow-Dung Logs, Bio-Briquettes, Eco Utility Products. Khurja, Uttar Pradesh.", canonical: "/" },
  about: { title: "Our Story — Gaurikrit Bio Products", description: "One natural resource — cow dung — recognised by traditional India, carried into contemporary applications: Eco-Paints, fuel directions, utility products.", canonical: "/about/" },
  colours: { title: "Prakritik Paint Colours — Gaurikrit", description: "Explore Gaurikrit Prakritik Paint Signature and Premium shade collections, with interactive wall colour previews.", canonical: "/colours/" },
  contact: { title: "Talk to Gaurikrit — Contact | Gaurikrit Bio Products", description: "Email, phones, address and GSTIN for Gaurikrit Bio Products. Enquire about Prakritik Distemper, Emulsion, bulk projects, partnerships or Gaushala collaboration.", canonical: "/contact/" },
  downloads: { title: "Downloads — Prakritik Paint Brochure | Gaurikrit", description: "View or download the Prakritik Paint brochure for Distemper and Emulsion.", canonical: "/downloads/" },
  paintCalculator: { title: "Paint Calculator — Estimate Your Project | Gaurikrit", description: "Four quick choices estimate your Prakritik Paint project — what you are painting, where, which format, how much wall area. Send the summary to Gaurikrit.", canonical: "/paint-calculator/" },
  products: { title: "Products — Eco-Paints, Biomass & Sustainable Material Solutions | Gaurikrit", description: "Gaurikrit product ecosystem: Eco-Paints (Distemper, Emulsion — documented), Cow-Dung Logs (development), Bio-Briquettes and Eco Utility Products (futureline).", canonical: "/products/" },
  distemper: { title: "Prakritik Distemper Paint — Cow Dung-Based | Gaurikrit", description: "Prakritik Distemper Paint: cow dung-based, matt finish, 1-20 kg packs, 200 sq.ft.** coverage, interior and exterior use. Gaurikrit Bio Products, Khurja, UP.", canonical: "/products/prakritik-distemper/" },
  emulsion: { title: "Prakritik Emulsion Paint — Cow Dung-Based | Gaurikrit", description: "Prakritik Emulsion Paint: cow dung-based, matt finish, 1-20 litre packs, 300 sq.ft.** coverage, interior and exterior use. Gaurikrit Bio Products, Khurja, UP.", canonical: "/products/prakritik-emulsion/" },
  sustainability: { title: "Sustainability & Circular Economy — Gaurikrit", description: "Gaurikrit's sustainability framework: circular economy, resource utilisation, qualitative impact areas, rural value creation and the measurement framework.", canonical: "/sustainability/" },
  innovation: { title: "Research & Innovation — Gaurikrit", description: "Gaurikrit's research focus areas: natural coatings, biomass energy, bio-composites, carbon reduction technologies and sustainable building materials.", canonical: "/innovation/" },
  forBusiness: { title: "Partners & Business Enquiries — Gaurikrit", description: "Build with Gaurikrit: distribution, dealership, architecture, contracting, institutional, industrial and sustainability partnerships.", canonical: "/for-business/" },
  whyPrakritik: { title: "Why Prakritik Paint — An Old Material, Reconsidered | Gaurikrit", description: "Cow dung has been used on Indian walls for generations. Prakritik Paint carries that material into a contemporary paint format. The material, the tradition.", canonical: "/why-prakritik/" },
  error404: { title: "404 — This wall hasn't been painted yet | Gaurikrit", description: "The page you were looking for has not been painted yet. Return to the Gaurikrit homepage.", canonical: '/' },
};
