// Admin page forms: which fields can be edited, with labels and help texts.
import { type Section, img, text, area, url, email, strings, list, at } from '@/cms/types'

const ICONS = 'One of: factory, building, salad, dumbbell, pill, truck, shield, award, headphones, rotate, calendar, heart, globe, stethoscope, flask, syringe, target, compass, users, leaf.'
const itd = [text('icon', 'Icon', ICONS), text('title', 'Title'), area('desc', 'Description')]
const band = (k: string, label: string) => at(k, [img('image', `${label}: photo`), text('tag', `${label}: small line`), text('title', `${label}: title`), area('text', `${label}: text`), text('button', `${label}: button`), text('link', `${label}: button goes to`, 'e.g. /store?category=supplements')])

export const ITEM_TEMPLATES: Record<string, unknown> = {
  'home.stats': { value: '', label: '' },
  'home.certifications': '',
  'home.testimonials': { text: '', name: '', role: '' },
}

export const SECTIONS: Section[] = [
  {
    id: 'site', label: 'Company & contact', page: '/contact',
    intro: 'Name, phone, email, hours and social links. They appear in the top bar, footer, contact page and order emails.',
    fields: [
      text('site.name', 'Company name'), text('site.shortName', 'Short name (logo)'), text('site.tagline', 'Slogan'),
      area('site.description', 'Short description', 'Footer and Google results.'),
      text('site.announcement', 'Top bar message', 'e.g. FREE DELIVERY ON ORDERS OVER 25,000 XAF.'),
      email('site.email', 'Email', 'Orders and form messages are also sent here when email is set up.'),
      text('site.phone', 'Phone'), text('site.whatsapp', 'WhatsApp number (optional)', 'With country code. Adds a WhatsApp button.'),
      area('site.address', 'Address (optional)'), text('site.hours', 'Opening hours'), text('site.locations', 'Where you operate', 'e.g. Cameroon | Russia | Europe'),
      url('site.social.facebook', 'Facebook link', 'Full address starting with https://. Leave empty to hide.'), url('site.social.instagram', 'Instagram link'), url('site.social.linkedin', 'LinkedIn link'), url('site.social.x', 'X (Twitter) link'), url('site.social.youtube', 'YouTube link'),
      url('site.url', 'Website address'),
    ],
  },
  {
    id: 'products', label: 'Store: products', page: '/store',
    intro: 'Your products and programs. Prices in XAF (numbers only). Orders placed on the site arrive in Messages.',
    fields: [
      list('catalog.products', 'Products', 'product', [
        text('name', 'Name'), text('category', 'Category', 'The id of a category from "Store: categories", e.g. medicines, supplements, protein, energy, sexual-wellness, programs.'),
        text('subcategory', 'Subcategory'), text('price', 'Price (XAF)', 'Numbers only, e.g. 4500'), text('salePrice', 'Sale price (XAF, optional)', 'Fill in to show the product on sale.'),
        text('unit', 'Unit', 'e.g. per box, per bottle, per month'), img('image', 'Photo'), area('description', 'Short description'), area('longDescription', 'Full description (product page)'),
        text('badge', 'Badge (optional)', 'e.g. Best Seller, Prescription Required'), strings('includes', 'What’s included (programs)', 'item'),
        text('inStock', 'In stock', 'yes or no'), text('featured', 'Featured on the home page', 'yes or no'), text('isNew', 'Mark as new', 'yes or no'),
        text('slug', 'Web address (optional)', 'Leave empty to make it from the name.'),
      ], { titleKey: 'name' }),
    ],
  },
  {
    id: 'categories', label: 'Store: categories & prices', page: '/store',
    fields: [
      list('catalog.categories', 'Categories', 'category', [text('label', 'Name'), text('id', 'Id', 'Short, lowercase, no spaces, e.g. supplements. Products use this id.'), text('tagline', 'Short description'), img('image', 'Photo'), strings('subcategories', 'Subcategories', 'subcategory')], { titleKey: 'label' }),
      text('catalog.exchangeRate', 'XAF per US dollar', 'Used to show approximate dollar prices, e.g. 610.'),
      text('catalog.showUsd', 'Show dollar prices', 'yes or no'),
      area('orders.note', 'Note in the cart', 'Shown before the customer sends an order request.'),
      area('orders.success', 'Message after an order request'),
    ],
  },
  {
    id: 'home', label: 'Home page', page: '/',
    fields: [
      list('home.slides', 'Banner slides', 'slide', [img('image', 'Photo', 'Wide photo, at least 1920 px.'), text('tag', 'Small line'), text('title', 'Title'), text('highlight', 'Highlighted words'), area('text', 'Text'), text('button1', 'Button 1'), text('link1', 'Button 1 goes to'), text('button2', 'Button 2'), text('link2', 'Button 2 goes to')], { titleKey: 'tag' }),
      list('home.stats', 'Figures', 'figure', [text('value', 'Figure', 'e.g. 300+'), text('label', 'Label', 'e.g. Products')], { titleKey: 'label', hint: 'Only real figures. Hidden while empty.' }),
      strings('home.certifications', 'Certifications', 'certification', 'Only certifications you really hold (e.g. a GMP certificate number). Hidden while empty.'),
      text('home.categoriesTag', 'Categories: small line'), text('home.categoriesTitle', 'Categories: title'),
      ...band('home.promo', 'Offer band'),
      text('home.featuredTag', 'Featured products: small line'), text('home.featuredTitle', 'Featured products: title'),
      ...band('home.editorial', 'Program band'),
      text('home.divisionsTag', 'Divisions: small line'), text('home.divisionsTitle', 'Divisions: title'), area('home.divisionsText', 'Divisions: text', 'The divisions themselves are in the "Divisions" tab.'),
      text('home.whyTag', '"Why us": small line'), text('home.whyTitle', '"Why us": title'), list('home.why', '"Why us" points', 'point', itd),
      ...band('home.promo2', 'Consultation band'),
      text('home.testimonialsTag', 'Testimonials: small line'), text('home.testimonialsTitle', 'Testimonials: title'),
      list('home.testimonials', 'Testimonials', 'testimonial', [area('text', 'Quote'), text('name', 'Name'), text('role', 'Role or city')], { titleKey: 'name', hint: 'Only real quotes, with permission. Hidden while empty.' }),
      text('home.blogTag', 'Blog: small line'), text('home.blogTitle', 'Blog: title'),
      text('home.newsletterTitle', 'Newsletter: title'), area('home.newsletterText', 'Newsletter: text'),
    ],
  },
  {
    id: 'divisions', label: 'Divisions', page: '/divisions',
    fields: [
      list('divisions.items', 'Divisions', 'division', [text('title', 'Name'), text('icon', 'Icon', ICONS), img('image', 'Photo'), area('desc', 'Short description (home page)'), area('long', 'Full description (Divisions page)'), strings('points', 'Key points', 'point')]),
      img('divisions.headerImage', 'Divisions page: top photo'), text('divisions.tag', 'Divisions page: small line'), area('divisions.intro', 'Divisions page: introduction'),
    ],
  },
  {
    id: 'services', label: 'Services page', page: '/services',
    fields: [list('services.items', 'Services', 'service', [text('title', 'Name'), text('icon', 'Icon', ICONS), img('image', 'Photo'), area('desc', 'Description'), text('link', '"Learn more" goes to', 'e.g. /divisions, /store, /contact')]), img('services.headerImage', 'Top photo')],
  },
  {
    id: 'about', label: 'About page', page: '/about',
    fields: [img('about.headerImage', 'Top photo'), text('about.tag', 'Small line'), text('about.title', 'Title'), strings('about.paragraphs', 'Paragraphs', 'paragraph'), list('about.gallery', 'Photos', 'photo', [img('', 'Photo')], { titleKey: 'alt' }), text('about.valuesTag', 'Values: small line'), text('about.valuesTitle', 'Values: title'), list('about.values', 'Values', 'value', itd)],
  },
  {
    id: 'blog', label: 'Blog', page: '/blog',
    fields: [list('blog.posts', 'Articles', 'article', [text('title', 'Title'), text('slug', 'Web address (optional)', 'Leave empty to make it from the title.'), text('category', 'Category'), text('date', 'Date'), img('image', 'Photo'), area('excerpt', 'Summary'), strings('content', 'Text', 'paragraph')])],
  },
  {
    id: 'contact', label: 'Contact & quote pages', page: '/contact',
    fields: [text('contact.tag', 'Contact: small line'), text('contact.title', 'Contact: title'), text('contact.formTitle', 'Contact: form title'), area('contact.success', 'Contact: message after sending'), text('quote.tag', 'Quote: small line'), text('quote.title', 'Quote: title'), area('quote.text', 'Quote: text'), area('quote.success', 'Quote: message after sending')],
  },
  { id: 'legal', label: 'Privacy & terms', page: '/privacy', fields: [strings('legal.privacy', 'Privacy policy', 'paragraph'), strings('legal.terms', 'Terms of sale', 'paragraph')] },
]
