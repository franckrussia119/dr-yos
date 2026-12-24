export type BlogPost = {
  slug: string
  title: string
  excerpt: string
  content: string[]
  category: string
  date: string
  image: string
}

// PLACEHOLDER ARTICLES — replace with real content when available.
export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'understanding-your-multivitamin',
    title: 'Do You Really Need a Daily Multivitamin?',
    excerpt: 'A practical look at who benefits most from daily multivitamins and how to choose one that actually fits your diet.',
    category: 'Nutrition',
    date: 'August 2026',
    image: 'https://images.unsplash.com/photo-1550572017-edd951b55104?w=800&q=80',
    content: [
      'Multivitamins are one of the most commonly purchased supplements, but not everyone needs one — and the right choice depends heavily on your existing diet, age, and health conditions.',
      'For people with restricted diets, limited access to fresh produce, or specific deficiencies identified through bloodwork, a well-formulated multivitamin can meaningfully close nutritional gaps.',
      'The most important thing is matching the formula to your actual needs rather than picking the most expensive bottle on the shelf. Our pharmacists can help you make that choice during any visit or consultation.',
    ],
  },
  {
    slug: 'antibiotic-resistance-what-to-know',
    title: 'Why Finishing Your Antibiotic Course Matters',
    excerpt: "Stopping antibiotics early feels harmless when symptoms improve — here's why it isn't, and what it means for your community.",
    category: 'Medicines',
    date: 'July 2026',
    image: 'https://images.unsplash.com/photo-1631549916768-4119b2e5f926?w=800&q=80',
    content: [
      'It is tempting to stop taking antibiotics once you start feeling better, but doing so allows the hardiest bacteria to survive and multiply — a key driver of antibiotic resistance.',
      'Resistance does not just affect the individual patient; resistant strains can spread within families and communities, making future infections harder to treat for everyone.',
      'Always complete the full course as prescribed, and never share prescription antibiotics with someone else, even if their symptoms look similar to yours.',
    ],
  },
  {
    slug: 'building-a-sustainable-fitness-routine',
    title: 'Protein Timing: Does It Actually Matter?',
    excerpt: 'The research on post-workout protein windows, and what actually matters more for real-world results.',
    category: 'Fitness',
    date: 'June 2026',
    image: 'https://images.unsplash.com/photo-1593095948071-474c5cc2989d?w=800&q=80',
    content: [
      'The idea of a narrow "anabolic window" right after training has been popularized for years, but more recent research suggests the timing window is far more forgiving than once believed.',
      'What matters more consistently is your total daily protein intake relative to your training volume and goals — hitting that target across the day outweighs precise timing.',
      'That said, having a convenient protein source on hand post-workout still helps many people simply hit their daily targets more consistently, which is where the real benefit lies.',
    ],
  },
]

export function getPostBySlug(slug: string) {
  return BLOG_POSTS.find((p) => p.slug === slug)
}
