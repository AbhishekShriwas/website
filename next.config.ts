import type { NextConfig } from "next";

/**
 * Static export for Firebase Hosting (free Spark plan): `next build` writes plain
 * HTML/CSS/JS to ./out, which `firebase deploy --only hosting` uploads.
 *
 * Static export cannot run server code, so:
 *  - Cache Components / Partial Prefetching are off (not supported with `output: "export"`).
 *  - Images are pre-optimised WebP files in /public/images (no runtime image optimiser).
 *  - Security headers live in firebase.json instead of here.
 *  - Enquiry forms send from the browser via Web3Forms (see src/lib/web3forms.ts).
 * To move to a host with a server later, see src/server-routes/README.md.
 */
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  poweredByHeader: false,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
