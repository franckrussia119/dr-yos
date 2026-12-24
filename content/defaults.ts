// ---------------------------------------------------------------------------
// Default content of the site. Everything here can be changed from the admin
// page (/admin); saved changes are stored in DATA_DIR/content.json.
// ---------------------------------------------------------------------------
import type { Img } from '@/cms/types'
import { PRODUCTS, CATEGORIES, EXCHANGE_RATE_XAF_PER_USD } from '@/lib/catalog-data'
import { BLOG_POSTS } from '@/lib/blog'

const U = (id: string, w = 1200) => `https://images.unsplash.com/${id}?w=${w}&q=80`
const im = (src: string, alt = '', pos = 'center'): Img => ({ src, pos, alt })
type ITD = { icon: string; title: string; desc: string }

export const DEFAULT_CONTENT = {
  site: {
    name: 'Dryoss Pharma',
    shortName: 'Dryoss',
    tagline: 'Your Complete Health Partner',
    description: 'Pharmaceutical manufacturing, medical supplies, nutrition specialists and health coaching — one health ecosystem.',
    email: 'info@dryoss-pharma.com',
    phone: '+237 650 000 000',
    whatsapp: '',
    address: '',
    hours: 'Monday to Saturday: 8am to 8pm',
    locations: 'Cameroon | Russia | Europe',
    announcement: 'FREE DELIVERY ON ORDERS OVER 25,000 XAF — SAME-DAY DELIVERY IN MAJOR CITIES',
    url: 'https://dryoss-pharma.com',
    social: { facebook: '', instagram: '', linkedin: '', x: '', youtube: '' },
  },

  home: {
    slides: [
      { image: im(U('photo-1576086213369-97a306d36557', 1920), 'Laboratory'), tag: 'Pharmaceutical Manufacturing', title: 'Quality Medicine', highlight: 'Made in Africa', text: 'A manufacturing facility producing high-quality pharmaceutical products for Africa and beyond.', button1: 'Shop Now', link1: '/store', button2: 'Explore', link2: '/divisions' },
      { image: im(U('photo-1559757148-5c350d0d3c56', 1920), 'Medical supplies'), tag: 'Medical Supplies', title: 'Equipping Every', highlight: 'Hospital and Clinic', text: 'Syringes, gloves, alcohol, bandages and medical supplies delivered to hospitals and clinics.', button1: 'Shop Now', link1: '/store', button2: 'Get Bulk Quote', link2: '/quote' },
      { image: im(U('photo-1490645935967-10de6ba17061', 1920), 'Healthy food'), tag: 'Nutrition Specialists', title: 'Expert Nutrition', highlight: 'For Better Health', text: 'Nutritionists available online and in person. Personalised diet plans, supplement guidance and chronic disease management.', button1: 'Shop Now', link1: '/store', button2: 'Explore', link2: '/divisions' },
      { image: im(U('photo-1571019613454-1cb2f99b2d8b', 1920), 'Coaching session'), tag: 'Health Coaching', title: 'Transform Your', highlight: 'Lifestyle Today', text: 'Health coaches guiding you through fitness, sleep, stress management and chronic disease prevention programs.', button1: 'Shop Now', link1: '/store', button2: 'Explore', link2: '/divisions' },
    ],
    stats: [] as { value: string; label: string }[],
    certifications: [] as string[],
    categoriesTag: 'Browse the Store',
    categoriesTitle: 'Shop by Category',
    promo: { image: im(U('photo-1587854692152-cbe660dbde88', 800), 'Health supplements'), tag: 'Limited-Time Offer', title: 'Up to 20% Off Select Supplements', text: 'Selected vitamins, minerals and wellness supplements are discounted this month while stocks last. Look for the “Sale” badge while browsing the store.', button: 'Shop the Sale', link: '/store?category=supplements' },
    featuredTag: 'Our Products',
    featuredTitle: 'Featured in the Store',
    editorial: { image: im(U('photo-1576091160399-112ba8d25d1d', 1600), 'Doctor consultation'), tag: 'Featured Program', title: 'Discover Doctor-Accompanied Care', text: 'Beyond products, our wellness programs pair you with real doctor check-ins throughout — for nutrition guidance, chronic disease management and general health counselling.', button: 'Explore Programs', link: '/store?category=programs' },
    divisionsTag: 'What We Do',
    divisionsTitle: 'Our 5 Health Divisions',
    divisionsText: 'Complete healthcare solutions from manufacturing to delivery, from nutrition to coaching.',
    whyTag: 'Our Promise',
    whyTitle: 'Why Choose Dryoss Pharma',
    why: [
      { icon: 'shield', title: 'Pharmacist Verified', desc: 'Every product checked and dispensed under pharmacist supervision.' },
      { icon: 'truck', title: 'Fast Delivery', desc: 'Same-day delivery in major cities, nationwide shipping available.' },
      { icon: 'headphones', title: 'Expert Support', desc: 'Pharmacists, nutritionists and health coaches ready to help.' },
      { icon: 'rotate', title: 'Easy Order Changes', desc: 'Adjust or cancel an order request before it ships, no hassle.' },
      { icon: 'calendar', title: 'Flexible Scheduling', desc: 'Book consultations and programs around your availability.' },
    ] as ITD[],
    promo2: { image: im(U('photo-1631815589968-fdb09a223b1e', 1600), 'Private consultation'), tag: 'Confidential & Discreet', title: 'Private Consultations, Real Answers', text: 'Sexual wellness and sensitive health concerns deserve privacy. Every consultation is confidential, and products ship in discreet packaging.', button: 'Book a Confidential Consultation', link: '/store?category=sexual-wellness' },
    testimonialsTag: 'Testimonials',
    testimonialsTitle: 'Trusted by Patients and Hospitals',
    testimonials: [] as { text: string; name: string; role: string }[],
    blogTag: 'From the Blog',
    blogTitle: 'Latest Articles',
    newsletterTitle: 'Stay in the Know',
    newsletterText: 'Sign up for health tips, offers and new arrivals.',
  },

  divisions: {
    headerImage: im(U('photo-1576086213369-97a306d36557', 1920)),
    tag: 'Complete Health Ecosystem',
    intro: 'From pharmaceutical manufacturing to personal health coaching — everything your health needs under one brand.',
    items: [
      { icon: 'factory', image: im(U('photo-1563213126-a4273aed2016', 900), 'Pharmaceutical laboratory'), title: 'Pharmaceutical Manufacturing', desc: 'Production of tablets, capsules, syrups, injectables and topical products to international standards.', long: 'Our manufacturing facility produces a wide range of pharmaceutical products. Every product is tested and verified by our quality control team before reaching patients.', points: ['Tablets and Capsules', 'Syrups and Liquids', 'Injectable Solutions', 'Topical Creams and Gels', 'Quality Control Lab', 'Cold Chain Distribution'] },
      { icon: 'building', image: im(U('photo-1559757148-5c350d0d3c56', 900), 'Medical supplies'), title: 'Medical Supplies', desc: 'Hospital and clinic supplies — syringes, gloves, alcohol, PPE, diagnostic equipment and lab consumables.', long: 'We supply hospitals, clinics, pharmacies and medical centres with everything they need. Bulk orders welcome with volume discounts.', points: ['Syringes and Needles', 'Alcohol and Antiseptics', 'Surgical Gloves', 'Bandages and Dressings', 'Masks and PPE', 'Diagnostic Equipment', 'Lab Consumables', 'Hospital Equipment'] },
      { icon: 'salad', image: im(U('photo-1490645935967-10de6ba17061', 900), 'Healthy meal'), title: 'Nutrition Specialists', desc: 'Nutritionists providing personalised diet plans, supplement guidance and chronic disease nutrition management, online and in person.', long: 'Nutritionists available online and in person. Personalised diet plans, supplement guidance and chronic disease nutrition management.', points: ['1-on-1 consultation (60 min)', 'Custom diet plans', 'Supplement guidance'] },
      { icon: 'dumbbell', image: im(U('photo-1506126613408-eca07ce68773', 900), 'Health coaching'), title: 'Health Coaching', desc: 'Personal health coaches for fitness planning, sleep, stress management and chronic disease prevention programs.', long: 'Our health coaches guide you through lifestyle changes that last. Fitness, sleep, stress management and chronic disease prevention — all personalised to your life and goals.', points: ['Fitness and exercise planning', 'Sleep and recovery coaching', 'Stress management', 'Chronic disease prevention'] },
      { icon: 'pill', image: im(U('photo-1584308666744-24d5c474f2ae', 900), 'Pharmacy'), title: 'Online Pharmacy', desc: 'Order medicines, vitamins and health products online with fast delivery to your door.', long: 'Browse and order medicines, vitamins and health products online. Prescription medicines available with a valid prescription.', points: ['Prescription Medicines', 'Over the Counter Drugs', 'Vitamins and Supplements', 'Personal Care Products', 'Baby and Child Health', 'Skin and Beauty Care'] },
    ],
  },

  services: {
    headerImage: im(U('photo-1559757148-5c350d0d3c56', 1920)),
    items: [
      { icon: 'factory', image: im(U('photo-1563213126-a4273aed2016', 600)), title: 'Pharmaceutical Manufacturing', desc: 'Production of tablets, capsules, syrups, injectables and topical products. B2B supply for pharmacies and distributors.', link: '/divisions' },
      { icon: 'building', image: im(U('photo-1631549916768-4119b2e5f926', 600)), title: 'Medical Supplies', desc: 'Syringes, alcohol, gloves, PPE, bandages, diagnostic equipment and more for hospitals, clinics and medical centres.', link: '/divisions' },
      { icon: 'salad', image: im(U('photo-1559339352-11d035aa65de', 600)), title: 'Nutrition Consulting', desc: 'Nutritionists providing personalised diet plans, supplement advice and chronic disease nutrition management. Online and in person.', link: '/divisions' },
      { icon: 'dumbbell', image: im(U('photo-1571019613454-1cb2f99b2d8b', 600)), title: 'Health Coaching', desc: 'Personal health coaches for fitness, sleep, stress management and chronic disease prevention.', link: '/divisions' },
      { icon: 'pill', image: im(U('photo-1584308666744-24d5c474f2ae', 600)), title: 'Online Pharmacy', desc: 'Medicines, vitamins and health products available online with fast delivery to your door.', link: '/store' },
      { icon: 'truck', image: im(U('photo-1601599963565-b7f49deb4761', 600)), title: 'Home Delivery', desc: 'Same-day delivery in major cities. Nationwide shipping available, with cold chain for temperature-sensitive products.', link: '/contact' },
    ],
  },

  about: {
    headerImage: im(U('photo-1576086213369-97a306d36557', 1920)),
    tag: 'Our Story',
    title: 'Built to Make Quality Healthcare Accessible',
    paragraphs: [
      'Dryoss Pharma was founded on a simple belief: quality healthcare should not be a privilege. We serve patients, hospitals, clinics and communities with medicines, supplies and health services.',
      'We operate five divisions: pharmaceutical manufacturing, medical supplies, nutrition consulting, health coaching and an online pharmacy, working together to provide complete, affordable and accessible healthcare.',
    ],
    gallery: [im(U('photo-1563213126-a4273aed2016', 400), 'Lab'), im(U('photo-1559757148-5c350d0d3c56', 400), 'Medical'), im(U('photo-1490645935967-10de6ba17061', 400), 'Nutrition'), im(U('photo-1571019613454-1cb2f99b2d8b', 400), 'Coaching')] as Img[],
    valuesTag: 'What Drives Us',
    valuesTitle: 'Our Values',
    values: [
      { icon: 'target', title: 'Mission', desc: 'Make quality healthcare accessible and affordable for everyone.' },
      { icon: 'compass', title: 'Vision', desc: 'Be a leading integrated health solutions provider — manufacturing, supplies, nutrition and coaching.' },
      { icon: 'shield', title: 'Integrity', desc: 'Every product and service meets high standards. We never compromise on quality or patient safety.' },
      { icon: 'heart', title: 'Community', desc: 'Healthcare transforms communities. Every patient we serve creates a ripple of health.' },
    ] as ITD[],
  },

  catalog: {
    exchangeRate: String(EXCHANGE_RATE_XAF_PER_USD),
    showUsd: 'yes',
    categories: CATEGORIES.map((c) => ({ id: c.id, label: c.label, tagline: c.tagline, image: im(c.image, c.label), subcategories: c.subcategories })),
    products: PRODUCTS.map((p) => ({
      slug: p.slug, name: p.name, category: p.category, subcategory: p.subcategory,
      price: String(p.priceXAF), salePrice: p.salePriceXAF ? String(p.salePriceXAF) : '', unit: p.unit,
      image: im(p.image, p.name), description: p.description, longDescription: p.longDescription || '',
      badge: p.badge || '', includes: p.includes || [],
      featured: p.isFeatured ? 'yes' : '', isNew: p.isNew ? 'yes' : '', inStock: p.inStock ? 'yes' : '',
    })),
  },

  blog: {
    posts: BLOG_POSTS.map((p) => ({ slug: p.slug, title: p.title, excerpt: p.excerpt, category: p.category, date: p.date, image: im(p.image, p.title), content: p.content })),
  },

  contact: { title: 'Contact Us', tag: 'Get In Touch', formTitle: 'Send Us a Message', success: 'Message sent! Our team will get back to you within 24 hours.' },
  quote: { tag: 'Bulk & Business Orders', title: 'Request a Quote', text: 'Hospitals, clinics, pharmacies and businesses: tell us what you need and we will send you a quote.', success: 'Quote request received. Our team will contact you within 24 hours.' },
  orders: { note: 'No payment is taken online. Submit your order request and our team will contact you to confirm availability, payment and delivery.', success: 'Order request sent! Our team will contact you shortly to confirm payment and delivery.' },
  legal: {
    privacy: ['Replace this text with your privacy policy, reviewed by a qualified lawyer, before collecting customer data.'],
    terms: ['Replace this text with your terms of sale, reviewed by a qualified lawyer, including prescription, delivery and refund rules.'],
  },
}

export type Content = typeof DEFAULT_CONTENT
