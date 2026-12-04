# Designated Tech

Next.js App Router website for Designated Tech, computer support and services. The approved HTML prototype in `docs/original-prototype.html` is the visual reference. Company details are centralized in `src/data/company.ts`: 067 173 5309; Core IT Solutions, Low Voltage, Network Installations, Smart Homes and Camera Systems; FK99 Plus Smartwatch R600.00. No unconfirmed reviews, addresses or certifications are published.

## Setup and commands

Requires Node.js 20.9+ and Yarn 1.22.22.

```bash
yarn install
yarn dev
yarn lint
yarn typecheck
yarn build
yarn start
```

Development and production servers default to http://localhost:3000. `yarn start` requires a completed build. Commit `yarn.lock`; use `yarn add` for dependency changes.

## Architecture

- `src/app`: server-rendered pages, dynamic service routes, page transition template, metadata, sitemap, robots and sharing image.
- `src/components/layout`: responsive navigation with active state and Escape handling.
- `src/components/animation`: reduced-motion-aware Motion reveals.
- `src/components/forms`: React Hook Form and Zod enquiry preparation.
- `src/components/Sections.tsx`: reusable server-rendered website sections and footer.
- `src/data/company.ts`: company, services, navigation and product configuration.
- `src/lib`: metadata and public URL utility.
- `public/illustrations`: original network SVG artwork.
- `docs`: design reference and verification notes.

Uses Next.js, React, TypeScript, Motion, Lucide React, React Hook Form, Zod and its form resolver. Existing CSS tokens and responsive architecture are retained. System fonts avoid external requests and font shifts. GSAP and Lenis are unnecessary for the present interactions; native smooth scrolling avoids scroll hijacking.

## Forms and future integration

Contact, support and quotation forms validate required fields and optional email, prepare a local request, and copy it with a manual fallback. Nothing is delivered to a server. Calling the published phone number is the available contact channel. Form state is held in memory, without persistent browser storage. Changing inputs invalidates the prepared output. Never request passwords or PINs.

A future backend should validate the same schema server-side, rate limit requests, provide abuse protection, define retention and consent policies, and return confirmed delivery states. Add server-only credentials to the hosting provider; never expose them through public environment variables. Configure an approved business email and delivery workflow before enabling submission.

## Environment and deployment

Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_SITE_URL` to the confirmed HTTPS origin, without a path. No company domain is assumed. This enables absolute canonical URLs and sitemap entries. Without it the sitemap is intentionally empty. No other environment variables are required.

Deploy to a Node.js-compatible Next.js host, such as Vercel: import the repository, select Yarn, run `yarn build`, configure the confirmed domain and environment, then redeploy. Self-host with `yarn build` and `yarn start` behind HTTPS. This task does not provision public hosting.

## Verification

Run the four validation commands above. On the production server, visit home, about, services, each of the five service routes, products, support, contact and request-quote. Invalid paths and service slugs must show the custom 404. Verify metadata, `/sitemap.xml`, `/robots.txt` and `/opengraph-image`.

At 375px, 768px and 1440px check navigation, card layout, forms and horizontal overflow. Use keyboard-only navigation, Escape to close the menu, visible focus, the skip link and reduced-motion preferences. Test empty forms, malformed phone/email, every service/product preselection, prepared text, copy success and denied clipboard permission. Confirm no request claims delivery. Check console and hydration warnings after route changes. Run Lighthouse against production, recording the environment and actual scores; do not infer scores from a successful build.

The D mark is retained from the reference. The supplied FK99 Plus product image is used unchanged. A confirmed domain and delivery backend remain business inputs before a public launch.

## Product catalogue

See [Product catalogue documentation](docs/PRODUCTS.md) for typed data, image locations, manual product updates, reusable components and the future Supabase administration plan.
