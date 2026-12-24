# Dryoss Pharma

Next.js 14 corporate site for Dryoss Pharma — pharmaceutical manufacturing,
medical supplies, nutrition specialists, health coaching, and online pharmacy.

## Local development

```bash
npm ci   # uses the committed package-lock.json
npm run dev
```

The Dockerfile sets `npm_config_legacy_peer_deps=true` as an environment
variable so no separate `.npmrc` file is needed. If you add dependencies,
run `export npm_config_legacy_peer_deps=true` first, then `npm install`,
then commit the updated `package-lock.json`.

**Important:** `package-lock.json` is committed on purpose — the Dockerfile
uses `npm ci`, which requires it to be present and in sync with
`package.json`.

## Site architecture

This is now a full commercial-site system, not just a marketing site:

- **`lib/brand.ts`** — single source of truth for brand name, tagline, colors,
  contact info. Change this file to re-theme/re-brand the entire site (colors
  are wired to CSS variables in `app/globals.css`).
- **`lib/products.ts`** — the product/service catalog. Categories, subcategories,
  pricing, badges, new/featured/sale flags all live here.
- **Mega menu, search overlay, wishlist, quick view** — all in `components/`,
  wired together via `CartContext.tsx` and `WishlistContext.tsx`.
- **`/store`** — full shop page with sidebar filters (category, price range,
  availability), sorting, and a mobile filter drawer. Supports `?category=x`
  in the URL (used by the mega menu, category cards, and footer links).
- **`/store/[slug]`** — individual product detail pages, auto-generated for
  every product in `lib/products.ts`, including basic Product structured
  data (JSON-LD) for SEO.
- **`/blog`**, **`/wishlist`**, **`/privacy`**, **`/terms`** — supporting pages.
- **`app/robots.ts`**, **`app/sitemap.ts`** — auto-generated `robots.txt` and
  `sitemap.xml`.

## Contact form

Contact, quote, newsletter and order requests are saved in the admin page's **Messages** inbox, and also sent by email (Resend) and/or Telegram when configured.

## Store / Shop

`/store` is a full product catalog with a shopping cart (`components/CartContext.tsx`,
`components/CartDrawer.tsx`) covering medicines, supplements, protein &
fitness, energy, sexual wellness, and doctor-accompanied nutrition/coaching
programs. Checkout does **not** process real payment — it submits an order
request via `/api/orders` (same Telegram mechanism as the contact form), and
your team follows up to confirm payment and delivery manually. This was a
deliberate choice to launch without needing a payment processor merchant
account set up first.

**To add/edit products:** use the admin page (`/admin` → Store: products). The original catalog in `lib/catalog-data.ts` is only the starting content. Each entry is one object
in the `PRODUCTS` array — edit `name`, `priceXAF`, `image`, `description`,
etc. directly. Prices are stored in XAF only; USD is computed automatically
using `EXCHANGE_RATE_XAF_PER_USD` in the same file (update that constant
if the exchange rate drifts, or hardcode per-product USD prices for exact
control instead).

To add real product photos, drop them in `public/images/products/` and
reference them as `/images/products/filename.jpg` instead of the current
Unsplash placeholder URLs.

**To upgrade to real payment later:** replace the "Submit Order Request"
step in `components/CartDrawer.tsx` with a Stripe Checkout session (or
Mobile Money API call), once you have the relevant merchant credentials.

## Deploying on Coolify

1. Push this repo to GitHub using `git` (not manual file upload — nested
   folders like `app/divisions` need real git to preserve structure):
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin <your-repo-url>
   git push -u origin main
   ```
2. In Coolify, create a new Application from this repo. **Set Build Pack to
   "Dockerfile"** — Coolify defaults to Nixpacks, which will ignore the
   Dockerfile in this repo unless you switch it explicitly.
3. Add `TELEGRAM_TOKEN` and `TELEGRAM_CHAT_ID` as environment variables if
   you want contact form notifications.
4. Port is `3000` (set via `EXPOSE 3000` in the Dockerfile).

## Images

All images are currently hotlinked from Unsplash (a stable, reputable CDN —
unlike a random WordPress site, these URLs are unlikely to break). If you
have real facility/product/team photos, swap them into `public/images/`
and update the `img:` fields throughout `app/page.tsx`, `app/about/page.tsx`,
`app/services/page.tsx`, and `app/divisions/page.tsx` — real photos will
make the site far more credible than stock imagery, especially for the
"Built to Scale" investor-facing section on the homepage.

## Content

Invented figures ("50K+ patients", "15+ countries"), certification badges (GMP, ISO) and testimonials were removed from the defaults: they appear once real ones are entered in `/admin`.

## Admin page: the client edits the site himself

All texts, photos, contact details, services, projects and lists are edited
at **`/admin`** (e.g. `https://example.com/admin`). Changes are live as soon as
they are saved; no code change or redeploy is needed.

- Sign in with the password set in the `ADMIN_PASSWORD` environment variable.
- **Messages:** every form sent on the site (contact, quote…) is kept in the
  admin page's inbox. With `RESEND_API_KEY` set, each one is also emailed.
- **Earlier versions:** each save keeps the previous version (the last 30,
  plus the original content), so any mistake can be undone.
- Uploaded photos are stored in `DATA_DIR/uploads` and served at `/media/...`.
- Code: content defaults in `content/defaults.ts`, admin forms in
  `content/schema.ts`, the admin kit in `cms/` and `app/admin/`.

### Environment variables (Coolify)

| Variable | Required | Purpose |
|---|---|---|
| `ADMIN_PASSWORD` | **yes** | Password of `/admin` (at least 8 characters). |
| `RESEND_API_KEY` | recommended | Emails each form message ([resend.com](https://resend.com)). |
| `CONTACT_FROM_EMAIL` | with Resend | Sender, e.g. `Website <contact@yourdomain.com>` (domain verified in Resend). |
| `CONTACT_TO_EMAIL` | no | Inbox for form messages (defaults to the email set in `/admin`). |
| `TELEGRAM_TOKEN`, `TELEGRAM_CHAT_ID` | no | Telegram alert for each form message. |

### Persistent storage (required)

Coolify → the application → **Storages** → add a volume with destination
path **`/app/data`**. Without it, every redeploy erases the edits made in
`/admin`, the uploaded photos and the messages. Back it up from time to time.
