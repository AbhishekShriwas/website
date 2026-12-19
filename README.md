# Global Roots Agro Venture — Corporate Website

Single-page corporate website for **Global Roots Agro Venture**, an international agro commodity trading and brokerage business (Sugar, Basmati Rice, Non-Basmati Rice, Maize, Millets and other agro commodities).

Built with **Next.js 16 (App Router) · TypeScript · Tailwind CSS 4 · Lucide icons · Resend · Zod**, ready to deploy on **Vercel**.

---

## What's included

| Area | Details |
|---|---|
| **Sections** | Hero (cross-fading cinematic imagery) · commodity ticker · About Us · 6 commodity cards · Trading Approach (4 steps) · Why Choose Us · Global Markets (animated dotted world map) · Buyer Enquiry · Supplier Registration · Contact · Footer |
| **Brand** | Original logo: icon mark (globe + sprouting leaf + roots branching into trade nodes) and horizontal wordmark. Files in `public/logo/` |
| **Forms** | Buyer enquiry (18 fields, specification options adapt to the commodity) and supplier registration (14 fields). Client and server validation share one Zod schema |
| **Backend** | `POST /api/buyer-enquiry` and `POST /api/supplier-enquiry` send formatted emails through Resend |
| **Protection** | Honeypot field, minimum fill-time check, same-origin check, per-IP rate limit, duplicate-submission detection, Resend idempotency keys, body-size limit, HTML escaping, a client-side lock against double clicks |
| **WhatsApp** | Floating button and contact links. The message includes the commodity the visitor picked. The button is hidden until a number is configured |
| **SEO** | Metadata, Open Graph and Twitter cards, a generated social image (`/opengraph-image`), canonical URLs, `sitemap.xml`, `robots.txt`, Organization JSON-LD (verified fields only), semantic HTML, alt text |
| **Legal** | `/privacy` and `/terms` (templates: have them reviewed by a legal adviser) |
| **UX** | Sticky navigation that turns solid on scroll, active-section highlighting, accessible mobile menu (focus trap, Escape key), scroll reveals, image zoom on hover, back-to-top button. Animations are turned off when the visitor asks for reduced motion |

### Honesty rules built into the code

- **No contact details are invented.** Email, WhatsApp, address and social links come only from environment variables. If a value is empty, that item is not shown.
- **No fake statistics, offices, certifications or customers.** The world map labels are described as market focus, not office locations.
- **The success message appears only after the email provider confirms delivery.** If email is not configured, visitors see a clear notice that the enquiry was *not* sent.
- Product availability disclaimers appear on the commodity section, the enquiry form and the terms page.

---

## Project structure

```
src/
  app/
    page.tsx                 # Single-page homepage (+ Organization JSON-LD)
    layout.tsx               # Fonts, global metadata
    globals.css              # Design system (palette, typography, animations)
    api/buyer-enquiry/route.ts
    api/supplier-enquiry/route.ts
    privacy/page.tsx  terms/page.tsx
    opengraph-image.tsx  apple-icon.tsx  icon.svg
    sitemap.ts  robots.ts
  components/
    Navbar  Hero  Marquee  About  CommoditySection  CommodityCard  EnquireButton
    TradingApproach  WhyChooseUs  GlobalMarkets  BuyerEnquiry  SupplierEnquiry
    Contact  Footer  WhatsAppButton  Logo  Reveal  SectionHeading  LegalPage
    EnquiryContext           # shares the selected commodity (cards → form → WhatsApp)
    forms/                   # Field components, Fieldset, status UI, submit hook
  config/
    site.ts                  # ★ All brand text, commodities, options, env-driven contact info
    map-data.json            # Generated hub coordinates for the world map
  lib/
    validation.ts            # Shared Zod schemas (client + server)
    email.ts                 # Resend integration (server-only)
    enquiry-handler.ts       # Shared API handler: checks, validation, delivery
    guard.ts                 # Rate limit, duplicates, timing, origin checks
    whatsapp.ts  countries.ts
  assets/og-bg.jpg           # Background for the social share image
public/
  images/                    # Optimised photography + dotted world map SVG
  logo/                      # Brand logo files (SVG)
scripts/
  generate-map.mjs           # Regenerates the dotted world map
  generate-logos.mjs         # Regenerates logo SVGs + favicon
.env.example
```

**To edit content** (commodity names, specifications, descriptions, dropdown options), change `src/config/site.ts`. The cards, forms, footer and WhatsApp messages all read from it.

---

## Run locally

Requirements: Node.js 20.9 or later.

```bash
npm install
cp .env.example .env.local      # then fill in values (see below)
npm run dev                     # http://localhost:3000
```

Other scripts:

```bash
npm run build      # production build
npm start          # serve the production build
npm run lint       # ESLint
npm run typecheck  # TypeScript
npm run generate:logos   # rebuild logo SVGs/favicon after editing the mark
npm run generate:map     # rebuild the dotted world map
```

---

## Environment variables

| Variable | Scope | Purpose |
|---|---|---|
| `RESEND_API_KEY` | server | Resend API key |
| `RESEND_FROM_EMAIL` | server | Verified sender, e.g. `Global Roots Website <enquiries@yourdomain.com>` |
| `ENQUIRY_EMAIL` | server | Inbox for buyer enquiries (comma-separate for several) |
| `SUPPLIER_EMAIL` | server | Inbox for supplier profiles (falls back to `ENQUIRY_EMAIL`) |
| `NEXT_PUBLIC_SITE_URL` | public | Production URL, e.g. `https://www.yourdomain.com`. Used for canonical URLs, sitemap and Open Graph |
| `NEXT_PUBLIC_CONTACT_EMAIL` | public | Official business email shown in Contact |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | public | Digits only, international format, no `+` |
| `NEXT_PUBLIC_PHONE_DISPLAY` | public | Optional formatted display of the number |
| `NEXT_PUBLIC_BUSINESS_ADDRESS` | public | Verified registered address (hidden if empty) |
| `NEXT_PUBLIC_LINKEDIN_URL` / `_INSTAGRAM_URL` / `_FACEBOOK_URL` / `_X_URL` | public | Verified company social accounts only |

`NEXT_PUBLIC_*` values are built into the site, so **redeploy after changing them**. Server variables (`RESEND_*`, `*_EMAIL`) are never sent to the browser.

> **Current status: email delivery is awaiting configuration.** Until the four server variables are set, both forms validate fully but respond with *"Online enquiries are not yet connected to our inbox, so this enquiry was NOT sent."* No false success message is shown.

### Setting up Resend (email delivery)

1. Create an account at [resend.com](https://resend.com).
2. **Domains → Add Domain.** Add your business domain and create the DNS records Resend lists (SPF/DKIM) at your domain registrar. Wait until the domain shows **Verified**.
3. **API Keys → Create API Key** with *Sending access*. Copy it into `RESEND_API_KEY`.
4. Set `RESEND_FROM_EMAIL` to an address on the verified domain, e.g. `Global Roots Website <enquiries@yourdomain.com>`.
5. Set `ENQUIRY_EMAIL` (and optionally `SUPPLIER_EMAIL`) to the inbox that should receive submissions.
6. Submit a test enquiry. The email's *Reply-To* is set to the visitor, so pressing **Reply** answers them directly.

(While testing you can use `onboarding@resend.dev` as the sender, but Resend then delivers only to the email address of your own Resend account.)

---

## Deploy free on Firebase Hosting (current setup)

The site is built as a **static export** (`output: "export"`) so it runs on Firebase's **free Spark plan**: no card, no server.

**How the free setup differs from the server version**

| | Free Firebase Hosting (now) | Server hosting (App Hosting / Vercel) |
|---|---|---|
| Pages, images, SEO, WhatsApp | ✅ Same | ✅ Same |
| Enquiry forms | Sent from the browser by **Web3Forms** to your inbox | Resend email + Global Roots CRM |
| CRM filing | ❌ Not available (it needs a secret key, which needs a server) | ✅ |
| Spam / duplicate checks | Honeypot, minimum fill time, duplicate check in the visitor's browser, Web3Forms' own spam filtering | Same plus server-side rate limiting |

The server code is kept in `src/server-routes/` (inactive). See `src/server-routes/README.md` to switch back.

**One-time setup**

1. **Web3Forms key (free):** go to [web3forms.com](https://web3forms.com), enter the inbox that should receive enquiries, and copy the access key from the email they send. The key is public by design and safe to include in the website.
2. Create `.env.production.local` in the project folder (it is git-ignored):
   ```bash
   NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY=your-access-key
   NEXT_PUBLIC_SITE_URL=https://your-project-id.web.app   # or your custom domain
   NEXT_PUBLIC_CONTACT_EMAIL=...
   NEXT_PUBLIC_WHATSAPP_NUMBER=...                         # digits only, e.g. 9198XXXXXXXX
   ```
3. Log in to Firebase once: `npx firebase-tools login`.

**Deploy (every time you change something)**

```bash
npm run deploy      # builds to ./out, then uploads it to Firebase Hosting
```

The site is then live at `https://<project-id>.web.app` and `https://<project-id>.firebaseapp.com`.

**Custom domain (free on Spark):** Firebase console → Hosting → **Add custom domain**. Add the DNS records it shows at your registrar; Firebase issues the SSL certificate automatically. Then set `NEXT_PUBLIC_SITE_URL` to the new domain and run `npm run deploy` again.

**Preview locally exactly as Firebase serves it:** `npm run build`, then `npx firebase-tools emulators:start --only hosting --project demo-globalroots` and open http://localhost:5000.

> Free plan limits (Firebase Hosting Spark: about 10 GB storage and 360 MB/day transfer; Web3Forms free tier: a monthly submission cap) are generous for a new company website. Check the current numbers on their pricing pages.

## Deploy to Vercel (alternative — needs the server version, see `src/server-routes/README.md`)

1. **Create a GitHub repository** (private is fine) and push this project:
   ```bash
   git add -A
   git commit -m "Global Roots Agro Venture website"
   git branch -M main
   git remote add origin https://github.com/<your-account>/<repo>.git
   git push -u origin main
   ```
2. At [vercel.com/new](https://vercel.com/new), **import the GitHub repository**. Vercel detects Next.js automatically, so the build settings need no changes.
3. Under **Environment Variables**, add every variable from the table above for the *Production* environment (and *Preview* if you want working forms there).
4. Click **Deploy**.
5. Open the `*.vercel.app` URL and run the testing checklist below.

### Connect your business domain and SSL

1. In Vercel: **Project → Settings → Domains → Add** `yourdomain.com` and `www.yourdomain.com`. Choose one as primary; Vercel redirects the other to it.
2. At your domain registrar, add the DNS records Vercel shows, usually:
   - `A` record for `@` → `76.76.21.21`
   - `CNAME` record for `www` → `cname.vercel-dns.com`

   Use the exact values Vercel displays, because they can differ per project.
3. Wait for the domain to show **Valid Configuration**. Vercel issues the SSL certificate automatically, usually within minutes. Then check that `https://yourdomain.com` shows a padlock.
4. Update `NEXT_PUBLIC_SITE_URL` to the final `https://` domain and **redeploy** so the canonical URLs, sitemap and Open Graph tags use it.
5. Optionally, submit `https://yourdomain.com/sitemap.xml` in [Google Search Console](https://search.google.com/search-console).

---

## Testing checklist (after each deployment)

- [ ] Every navigation link scrolls to its section, and the mobile menu opens, closes and responds to Escape
- [ ] **Enquire about …** buttons preselect the right commodity, and the specification options match it
- [ ] Buyer form: an empty submit shows errors; a valid submit shows the thank-you message, **and the email arrives**
- [ ] Supplier form: same checks, including the trade-term chips
- [ ] Submitting the same enquiry twice gives "already received" rather than a second email
- [ ] The WhatsApp button opens a chat with the right number, and its message names the selected commodity
- [ ] Contact section shows only the verified details you configured
- [ ] `/sitemap.xml`, `/robots.txt` and `/opengraph-image` load with your production domain
- [ ] Check the layout at 1440, 1280, 768, 390 and 320 px widths

### Verified during development

- `npm run lint`, `npm run typecheck` and `npm run build` pass with no errors.
- Headless Chrome at 1440, 1280, 768, 390 and 320 px: no horizontal overflow, no broken images, no console errors.
- API checks: validation errors (400), honeypot (400), cross-origin (403), too-fast submission (400), and the honest "not configured" response (503) when email isn't set up.
- Browser flows: commodity preselection, client validation with focus on the first error, the "not sent" warning, the success panel (with a mocked backend), the mobile menu, and the WhatsApp message with the commodity, tested using placeholder values that were not saved.
- **Not yet verified:** actual email delivery, which needs your Resend credentials, and the live deployment.

---

## Notes and limitations

- **Rate limiting and duplicate detection are kept in memory.** On serverless hosting each instance has its own memory, so these are best-effort. The honeypot, timing check and Resend idempotency key add further protection. If spam becomes a problem, move `src/lib/guard.ts` to a shared store such as Upstash Redis, or add Cloudflare Turnstile.
- **Submissions are not stored in a database.** They are delivered by email only. Ask for database storage if you need an enquiry history.
- **Legal pages are templates.** Have them reviewed for your jurisdiction.

---

## Photography

All photos are from [Pexels](https://www.pexels.com) and used under the [Pexels License](https://www.pexels.com/license/), which allows free commercial use without attribution. They are hosted locally in `public/images/` and served as AVIF/WebP through `next/image`.

| File | Pexels photo ID |
|---|---|
| hero-harvest.jpg | 30576880 |
| hero-port.jpg | 2231744 |
| hero-sunrise.jpg | 2407608 |
| about-terraces.jpg | 2132057 |
| port-containers.jpg | 3057963 |
| cargo-ship.jpg | 1554646 |
| wheat-field.jpg | 10924605 |
| sugar.jpg | 11477544 |
| basmati.jpg | 18328392 |
| non-basmati.jpg | 14518996 |
| maize.jpg | 8467428 |
| millets.jpg | 7420512 |
| sorghum.jpg | 13867829 |
| other-commodities.jpg | 8287244 |

To view a source photo, open `https://www.pexels.com/photo/<id>/`. Replacing a photo with your own product images only needs a file swap, as long as you keep the file name.

## Connection to the Global Roots CRM

Every buyer enquiry and supplier profile is also filed in the CRM, at the same time as the email:

- the sender is matched by email to an existing buyer or supplier, or added as a **lead** tagged `website`;
- an **inquiry** is created and shows as *pending today* in the CRM's Daily Tracker until someone updates the customer;
- the visitor's reference number becomes the CRM inquiry number (e.g. `INQ-2026-0042`).

Set `CRM_API_URL` and `CRM_WEBSITE_KEY` (same value as `WEBSITE_API_KEY` in the CRM backend). If either is empty, the
CRM step is skipped. If the CRM is unreachable the email still goes out; if email is not configured but the CRM took
the enquiry, the visitor still sees success. Nothing is ever lost silently: failures are written to the server log.

Local test: run the CRM demo (`backend\run_demo.ps1`, with `WEBSITE_API_KEY` set), put `CRM_API_URL=http://localhost:8000`
and the same key in `.env.local`, then `npm run dev` and submit the buyer form.

## Deploy to Firebase App Hosting (paid Blaze plan — needs the server version, see `src/server-routes/README.md`)

App Hosting runs the server routes the enquiry forms need (plain Firebase Hosting would not). It requires the
**Blaze** (pay-as-you-go) plan; a small site normally stays inside the free tier.

1. Push this folder to a GitHub repository.
2. Firebase console → **App Hosting → Get started** → connect the repository, branch `main`, root directory `/`.
3. Create the secrets once:
   `firebase apphosting:secrets:set resendApiKey` and `firebase apphosting:secrets:set crmWebsiteKey`.
4. Fill in the empty values in [`apphosting.yaml`](apphosting.yaml) (`CRM_API_URL`, `RESEND_FROM_EMAIL`, `NEXT_PUBLIC_SITE_URL`, …), commit, and push. Every push to `main` deploys.
5. Custom domain: App Hosting → your backend → **Settings → Domains → Add custom domain**, then add the DNS records it shows.
