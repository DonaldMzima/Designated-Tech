# Product catalogue

## Local data and components

`src/types/product.ts` defines the shared Product contract. `src/data/products.ts` stores local records and exposes `getPublishedProducts` and `getProductBySlug`. Only published records appear in public listings, detail routes, enquiry options and the sitemap. IDs remain stable when names change. Price is numeric in the stated currency; display formatting lives in `src/lib/products.ts`. Created and updated ISO timestamps describe catalogue maintenance, not product release dates.

Each record includes ID, name, model, slug, category, description, price, currency, image metadata, key features, technical specifications, additional features, package contents, availability status, publication status and timestamps. Availability can be unconfirmed, in_stock or out_of_stock; publication can be draft, published or archived. Unknown availability never implies stock. The FK99 Plus dimensions remain pending confirmation because the supplied source dimensions were ambiguous.

Reusable Server Components in `src/components/products`:

- ProductCard: homepage/catalogue summary and enquiry links.
- ProductDetails: breadcrumb, overview, features, specifications and package contents.
- ProductSpecifications: accessible definition list with responsive rows.
- ProductGallery: Next.js Image rendering with intrinsic dimensions, responsive sizes and uncropped proportions; supports multiple images without requiring carousel JavaScript.

Product routes use `/products/[slug]`, with metadata and static parameters derived from published data. The server-rendered Support section passes published product names to the shared client form, keeping catalogue queries outside the client bundle. No database or authentication dependency has been added.

## Images and manual updates

Place supplied originals in `public/images/products/`. The FK99 Plus image is at `public/images/products/fk99_plus_smartwatch_product_hero.png`, copied byte-for-byte from the attached `Screenshot 2026-12-04 at 06.04.13.png` (596 × 600). It is neither generated nor retouched. The public URL starts with `/images/products/`.

To add a product, append a Product record in `src/data/products.ts`, using a unique stable ID and URL-safe slug. Add images with accurate intrinsic dimensions and descriptive alt text. Supply only confirmed information; leave availability unconfirmed if unknown. Set the record to draft until ready, then published. Update `updatedAt` whenever data changes. Archive or unpublish to remove it from the public catalogue. Run `yarn lint`, `yarn typecheck` and `yarn build`, then check the catalogue, detail route, enquiry selection and images. Retain the confirmed site origin environment setting for sitemap URLs.

## Future Supabase integration

Replace the local repository functions with server-side Supabase queries and map database rows to the existing Product contract. Page callers can await those functions when they become asynchronous; presentational components continue receiving Product objects. Suggested tables: products, categories, ordered product_images, ordered product_specifications and enquiries. Preserve numeric prices, currency, status values and timestamp semantics. Public reads must return published products only. Store image objects in Supabase Storage, persist their metadata in product_images, and configure Next.js remote image patterns for the approved storage host.

The future Next.js dashboard requires Supabase Authentication with authorized staff roles, row-level security for product/category mutations and enquiry access, and restricted Storage upload/delete policies. Keep privileged credentials server-only. Provide add/edit/archive/delete, validated image uploads with alt text and ordering, category management, price and stock controls, specifications editing, publish/unpublish controls and enquiry management. Include audit history and explicit destructive-action handling. Validate uploads, content and prices server-side; invalidate affected catalogue pages after edits. Decide enquiry consent, retention and delivery behavior before persisting customer data. None of this dashboard, authentication, storage or database integration is implemented yet.
