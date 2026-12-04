# Design and implementation

The supplied HTML prototype is the primary reference. Preserve the navy gradient hero, network SVG, sticky white navigation, blue buttons, three-column service cards, pale sections and responsive layout. The secondary support reference is https://tstec.com/support; it informs the clear contact hierarchy, without adopting its service claims or workflows.

## Visual system

Navy `#10243b`, blue `#087cba`, pale `#eef5f8`, ink `#172b3b`, muted `#526575`. System fonts match the prototype without downloads. Containers are 1180px with responsive padding. Grids move from three to two to one column, and split sections stack below 800px. The supplied D mark, network artwork and supplied FK99 Plus photograph remain in use. Product imagery preserves its original aspect ratio.

## Animation architecture

Motion provides progressive, once-only viewport reveals and service staggering. CSS adds short page entrances, mobile navigation entrances, button feedback and SVG connection flow. Motion content remains visible before hydration. Reduced-motion preferences disable movement in both React and CSS. Native smooth scrolling preserves normal scroll behavior. No GSAP or Lenis dependency is needed.

## Content and architecture

Company details and five services are centralized in `src/data/company.ts`; typed catalogue records live in `src/data/products.ts`. No rating, testimonial, address, certification, response-time guarantee or extra service is asserted. Page routes and reusable sections are Server Components; navigation, forms and Motion wrappers are the client boundaries. CSS stays in `src/app/globals.css` using the original design tokens.

Contact, technical support and quotation pages use the shared validated enquiry form. Service and product enquiry links preselect the corresponding option. Prepared text is local and never presented as delivered. Form feedback uses associated error descriptions and a persistent live region; clipboard failure selects text for manual copying.

## SEO and accessibility

Routes have distinct titles, descriptions and configured canonical URLs. A generated sharing image and business JSON-LD use confirmed information only. A confirmed `NEXT_PUBLIC_SITE_URL` is needed for the production sitemap. No fabricated address or rating is included. Semantic landmarks, labelled forms, visible focus, active navigation, mobile Escape handling, skip navigation and reduced-motion support are provided.

## Validation

Run `yarn install`, `yarn lint`, `yarn typecheck` and `yarn build`. Follow the production browser checklist in README.md. Record actual results and limitations in `docs/VALIDATION.md`. Keep `docs/original-prototype.html` as the historical design reference.
