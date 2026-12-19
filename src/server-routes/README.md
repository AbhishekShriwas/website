# Server routes (inactive on free Firebase Hosting)

These are the original Next.js API routes. They send enquiries by email through Resend and
file them in the Global Roots CRM, and they need a server, so they are **not** used while the
site is a static export on Firebase's free Spark plan. On the free plan, forms are sent from the
browser through Web3Forms (`src/lib/web3forms.ts`).

To re-enable them on a host with a server (Firebase App Hosting on the Blaze plan, Vercel,
Netlify and similar):

1. Move `src/server-routes/api` back to `src/app/api`.
2. In `next.config.ts`, remove `output: "export"` and `images.unoptimized`, and turn
   `cacheComponents` back on if you want it.
3. In `src/components/forms/useEnquirySubmit.ts`, switch the sender back to `fetch("/api/<kind>-enquiry")`.
4. Configure `RESEND_*`, `ENQUIRY_EMAIL`, `CRM_API_URL` and `CRM_WEBSITE_KEY` (see `.env.example` and `apphosting.yaml`).
