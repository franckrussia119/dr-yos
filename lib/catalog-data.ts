// Original product catalog: the default content of the store. The live
// catalog is edited in the admin page (/admin) and loaded by lib/products.ts.
// Prices are stored in XAF (CFA Franc); USD is computed for display using
// EXCHANGE_RATE_XAF_PER_USD below (update if the rate drifts, or add a
// usdPrice field per item for exact control instead).
export const EXCHANGE_RATE_XAF_PER_USD = 610

export type CategoryId = 'medicines' | 'supplements' | 'protein' | 'energy' | 'sexual-wellness' | 'programs'

export type Product = {
  id: string
  slug: string
  category: CategoryId
  subcategory: string
  name: string
  priceXAF: number
  salePriceXAF?: number
  unit: string
  image: string
  description: string
  longDescription?: string
  badge?: string
  type: 'product' | 'program'
  includes?: string[]
  isNew?: boolean
  isFeatured?: boolean
  inStock: boolean
}

export const CATEGORIES: { id: CategoryId; label: string; tagline: string; image: string; subcategories: string[] }[] = [
  { id: 'medicines', label: 'Medicines', tagline: 'Prescription and over-the-counter medication', image: 'https://images.unsplash.com/photo-1631549916768-4119b2e5f926?w=700&q=80', subcategories: ['Pain Relief', 'Antibiotics', 'Antimalarial', 'Rehydration'] },
  { id: 'supplements', label: 'Supplements', tagline: 'Vitamins, minerals and daily health support', image: 'https://images.unsplash.com/photo-1550572017-edd951b55104?w=700&q=80', subcategories: ['Multivitamins', 'Bone & Immunity', 'Heart & Brain', 'Digestive Health'] },
  { id: 'protein', label: 'Protein & Fitness', tagline: 'Build strength and recover faster', image: 'https://images.unsplash.com/photo-1593095948071-474c5cc2989d?w=700&q=80', subcategories: ['Whey Protein', 'Plant Protein', 'Recovery', 'Performance'] },
  { id: 'energy', label: 'Energy', tagline: 'Natural and clinical energy support', image: 'https://images.unsplash.com/photo-1595856619767-ab739fa0bbf6?w=700&q=80', subcategories: ['Natural Boosters', 'B-Vitamins', 'Hydration'] },
  { id: 'sexual-wellness', label: 'Sexual Wellness', tagline: 'Confidential, doctor-approved products', image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=700&q=80', subcategories: ["Men's Health", "Women's Health", 'Confidential Consultations'] },
  { id: 'programs', label: 'Nutrition & Coaching', tagline: 'Guided programs with real doctor support', image: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=700&q=80', subcategories: ['Nutrition Guidance', 'Health Counseling', 'Doctor-Accompanied Programs'] },
]

// PLACEHOLDER CATALOG — replace name/price/image/description per item with
// real data. The structure (fields, categories) is designed to stay the same.
export const PRODUCTS: Product[] = [
  // MEDICINES
  { id: 'med-1', slug: 'paracetamol-500mg', category: 'medicines', subcategory: 'Pain Relief', type: 'product', name: 'Paracetamol 500mg (20 tablets)', priceXAF: 1500, unit: 'per box', image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=700&q=80', description: 'Fast-acting pain and fever relief. Pharmacist-dispensed quality.', longDescription: 'A trusted first-line option for mild to moderate pain and fever. Each box contains 20 film-coated tablets, manufactured to pharmacopoeia standards and dispensed under pharmacist supervision.', inStock: true, isFeatured: true },
  { id: 'med-2', slug: 'amoxicillin-500mg', category: 'medicines', subcategory: 'Antibiotics', type: 'product', name: 'Amoxicillin 500mg (Antibiotic)', priceXAF: 4500, unit: 'per course', image: 'https://images.unsplash.com/photo-1631549916768-4119b2e5f926?w=700&q=80', description: 'Broad-spectrum antibiotic. Prescription required at checkout.', longDescription: 'A broad-spectrum penicillin antibiotic used to treat a range of bacterial infections. A valid prescription is required — our pharmacist will confirm this when your order is processed.', badge: 'Prescription Required', inStock: true },
  { id: 'med-3', slug: 'antimalarial-combination-therapy', category: 'medicines', subcategory: 'Antimalarial', type: 'product', name: 'Antimalarial Combination Therapy', priceXAF: 6000, unit: 'per course', image: 'https://images.unsplash.com/photo-1584362917165-526a968579e8?w=700&q=80', description: 'WHO-recommended artemisinin-based combination treatment.', longDescription: 'An artemisinin-based combination therapy (ACT) in line with WHO treatment guidelines for uncomplicated malaria. Complete the full course as directed even if symptoms improve early.', inStock: true, isFeatured: true },
  { id: 'med-4', slug: 'oral-rehydration-salts', category: 'medicines', subcategory: 'Rehydration', type: 'product', name: 'Oral Rehydration Salts', priceXAF: 800, unit: 'per sachet pack', image: 'https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=700&q=80', description: 'Essential rehydration for diarrhea, heat exhaustion and recovery.', inStock: true, isNew: true },

  // SUPPLEMENTS
  { id: 'sup-1', slug: 'multivitamin-complex', category: 'supplements', subcategory: 'Multivitamins', type: 'product', name: 'Multivitamin Complex (60 caps)', priceXAF: 8500, unit: 'per bottle', image: 'https://images.unsplash.com/photo-1550572017-edd951b55104?w=700&q=80', description: 'Complete daily vitamin and mineral support for adults.', longDescription: 'A comprehensive daily formula covering essential vitamins A through Zinc, designed to fill common dietary gaps and support overall wellbeing.', badge: 'Best Seller', inStock: true, isFeatured: true },
  { id: 'sup-2', slug: 'vitamin-d3-k2', category: 'supplements', subcategory: 'Bone & Immunity', type: 'product', name: 'Vitamin D3 + K2', priceXAF: 7000, unit: 'per bottle', image: 'https://images.unsplash.com/photo-1607619056574-7b8d3ee536b2?w=700&q=80', description: 'Bone health, immune support and calcium absorption.', inStock: true },
  { id: 'sup-3', slug: 'omega-3-fish-oil', category: 'supplements', subcategory: 'Heart & Brain', type: 'product', name: 'Omega-3 Fish Oil (90 caps)', priceXAF: 9500, salePriceXAF: 7900, unit: 'per bottle', image: 'https://images.unsplash.com/photo-1616671276441-2f2c277b8bf6?w=700&q=80', description: 'Heart and brain health support, high EPA/DHA concentration.', badge: 'Sale', inStock: true },
  { id: 'sup-4', slug: 'iron-folic-acid', category: 'supplements', subcategory: 'Multivitamins', type: 'product', name: 'Iron + Folic Acid', priceXAF: 5500, unit: 'per bottle', image: 'https://images.unsplash.com/photo-1471864190281-a93a3070b6de?w=700&q=80', description: 'Supports healthy blood and energy, recommended for anemia.', inStock: true },
  { id: 'sup-5', slug: 'probiotic-digestive-support', category: 'supplements', subcategory: 'Digestive Health', type: 'product', name: 'Probiotic Digestive Support', priceXAF: 11000, unit: 'per bottle', image: 'https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=700&q=80', description: 'Multi-strain probiotic for gut and immune health.', inStock: true, isNew: true },

  // PROTEIN & FITNESS
  { id: 'pro-1', slug: 'whey-protein-isolate', category: 'protein', subcategory: 'Whey Protein', type: 'product', name: 'Whey Protein Isolate (2kg)', priceXAF: 32000, unit: 'per tub', image: 'https://images.unsplash.com/photo-1593095948071-474c5cc2989d?w=700&q=80', description: 'Fast-absorbing muscle recovery and growth support.', longDescription: 'A high-purity whey isolate with minimal lactose and fat, ideal for post-workout recovery and daily protein targets. Mixes easily, neutral flavor base.', badge: 'Best Seller', inStock: true, isFeatured: true },
  { id: 'pro-2', slug: 'plant-based-protein-blend', category: 'protein', subcategory: 'Plant Protein', type: 'product', name: 'Plant-Based Protein Blend (1kg)', priceXAF: 24000, unit: 'per bag', image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=700&q=80', description: 'Pea and rice protein blend, dairy-free and easy to digest.', inStock: true, isNew: true },
  { id: 'pro-3', slug: 'bcaa-recovery-formula', category: 'protein', subcategory: 'Recovery', type: 'product', name: 'BCAA Recovery Formula', priceXAF: 18000, unit: 'per tub', image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=700&q=80', description: 'Reduce muscle soreness and support lean muscle retention.', inStock: true },
  { id: 'pro-4', slug: 'creatine-monohydrate', category: 'protein', subcategory: 'Performance', type: 'product', name: 'Creatine Monohydrate (300g)', priceXAF: 15000, unit: 'per tub', image: 'https://images.unsplash.com/photo-1584735175315-9d5df23860e6?w=700&q=80', description: 'Clinically studied strength and power output support.', inStock: true, isFeatured: true },

  // ENERGY
  { id: 'ene-1', slug: 'natural-energy-boost', category: 'energy', subcategory: 'Natural Boosters', type: 'product', name: 'Natural Energy Boost Capsules', priceXAF: 9000, unit: 'per bottle', image: 'https://images.unsplash.com/photo-1550572017-edd951b55104?w=700&q=80', description: 'Ginseng and B-vitamin blend for sustained natural energy.', inStock: true },
  { id: 'ene-2', slug: 'b-complex-energy-support', category: 'energy', subcategory: 'B-Vitamins', type: 'product', name: 'B-Complex Energy Support', priceXAF: 6500, unit: 'per bottle', image: 'https://images.unsplash.com/photo-1607619056574-7b8d3ee536b2?w=700&q=80', description: 'Full B-vitamin spectrum for energy metabolism and focus.', inStock: true },
  { id: 'ene-3', slug: 'electrolyte-hydration-mix', category: 'energy', subcategory: 'Hydration', type: 'product', name: 'Electrolyte Hydration Mix', priceXAF: 7500, unit: 'per canister', image: 'https://images.unsplash.com/photo-1595856619767-ab739fa0bbf6?w=700&q=80', description: 'Replenish electrolytes lost through exercise and heat.', inStock: true, isNew: true },

  // SEXUAL WELLNESS
  { id: 'sex-1', slug: 'mens-vitality-support', category: 'sexual-wellness', subcategory: "Men's Health", type: 'product', name: "Men's Vitality Support", priceXAF: 14000, unit: 'per bottle', image: 'https://images.unsplash.com/photo-1550572017-edd951b55104?w=700&q=80', description: 'Doctor-approved natural formula for male sexual health. Discreet packaging.', badge: 'Discreet Packaging', inStock: true },
  { id: 'sex-2', slug: 'womens-hormonal-balance', category: 'sexual-wellness', subcategory: "Women's Health", type: 'product', name: "Women's Hormonal Balance Support", priceXAF: 13000, unit: 'per bottle', image: 'https://images.unsplash.com/photo-1607619056574-7b8d3ee536b2?w=700&q=80', description: 'Supports hormonal balance and reproductive wellness. Discreet packaging.', badge: 'Discreet Packaging', inStock: true },
  { id: 'sex-3', slug: 'confidential-consultation', category: 'sexual-wellness', subcategory: 'Confidential Consultations', type: 'product', name: 'Confidential Consultation + Products', priceXAF: 20000, unit: 'per session + products', image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=700&q=80', description: 'Private consultation with a doctor plus a personalized product recommendation.', badge: 'Includes Doctor Consultation', inStock: true, isFeatured: true },

  // PROGRAMS (services — same order-request flow as products)
  { id: 'prog-1', slug: 'personalized-nutrition-guidance', category: 'programs', subcategory: 'Nutrition Guidance', type: 'program', name: 'Personalized Nutrition Guidance', priceXAF: 25000, unit: 'per month', image: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=700&q=80', description: 'A custom nutrition plan built around your health goals, with monthly check-ins.', includes: ['Initial 60-min consultation', 'Custom meal plan', 'Monthly progress check-ins', 'WhatsApp support access'], inStock: true, isFeatured: true },
  { id: 'prog-2', slug: 'health-counseling-sessions', category: 'programs', subcategory: 'Health Counseling', type: 'program', name: 'Health Counseling Sessions', priceXAF: 15000, unit: 'per session', image: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=700&q=80', description: 'One-on-one counseling with a health professional on any health concern.', includes: ['60-minute private session', 'Personalized action plan', 'Follow-up notes and referrals if needed'], inStock: true },
  { id: 'prog-3', slug: 'doctor-accompanied-wellness-manual', category: 'programs', subcategory: 'Doctor-Accompanied Programs', type: 'program', name: 'Doctor-Accompanied Wellness Manual', priceXAF: 35000, unit: 'per program', image: 'https://images.unsplash.com/photo-1576086213369-97a306d36557?w=700&q=80', description: 'A complete self-guided health manual with scheduled doctor check-ins throughout.', includes: ['Full printed/digital wellness manual', '3 scheduled doctor check-in calls', 'Personalized health tracking sheet', '30 days of message support'], badge: 'Doctor Accompaniment', inStock: true, isNew: true },
  { id: 'prog-4', slug: 'chronic-disease-management', category: 'programs', subcategory: 'Doctor-Accompanied Programs', type: 'program', name: 'Chronic Disease Management Program', priceXAF: 45000, unit: 'per 3 months', image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=700&q=80', description: 'Ongoing support for diabetes, hypertension and other chronic conditions.', includes: ['Monthly doctor consultations', 'Nutrition and lifestyle plan', 'Medication management guidance', 'Emergency contact access'], badge: 'Doctor Accompaniment', inStock: true, isFeatured: true },
]

