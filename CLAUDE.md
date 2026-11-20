# Flesvik Juletre

Marketing + order site for Flesvik Juletre (Christmas tree farm in Feiring, Eidsvoll). Built by Pareo Webdesign. All UI copy is Norwegian (bokmål). Live at https://flesvikjuletre.no, deployed on Vercel (SPA rewrite in `vercel.json`).

## Stack
- Vite 7 + React 19, plain JSX (no TypeScript), CSS Modules (`Component.module.css` next to each component).
- React Router 7 via `createBrowserRouter` in `src/Routes/Routes.jsx`.
- FontAwesome icons, EmailJS (`@emailjs/browser`) for orders. No backend.
- Scripts: `npm run dev`, `npm run build`, `npm run lint`.

## Routes
| Path | Component | Notes |
|---|---|---|
| `/` | `src/App.jsx` | Landing page: hero, self-harvest (Flesvik Gård) + self-service (Haakens gård) sections |
| `/våre-trær` | `src/pages/OurTrees` | Carousel, tree types, tree care |
| `/om-oss` | `src/pages/AboutUs` | Family/farm story, phone numbers |
| `/bestill` | `src/pages/Order` | Delivery info + `ContactForm` |

Every page renders its own `Navbar` + `Footer` (no shared layout route) and calls `useScrollToTop()` and `useSeo({ title, description })`.

## Order flow
- `src/components/ContactForm/ContactForm.jsx` holds form state; validation in `src/hooks/useFormValidation.js` (Norwegian error messages; 8-digit phone, 4-digit postcode, message ≤ 300 chars). Validates on submit (focuses first invalid field), then per-field on blur. On success the form is replaced by a confirmation panel with the Vipps step.
- Pricing in `src/hooks/useTreePrice.js`: `TREE_PRICES` (Fjelledelgran 600, Norsk gran 450) and `HEIGHT_SURCHARGE` (Fjelledelgran ≥ 2.5 m +100, Norsk gran ≥ 4 m +150). Default height 2.3 m. Heights accept "2,5" or "2.5".
- `src/config/emailJsConfig.js` → `sendContactEmail` sends two EmailJS mails: order to the business, then autoreply to customer. Env vars (`.env`, gitignored): `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID`, `VITE_EMAILJS_AUTOREPLY_TEMPLATE_ID`, `VITE_EMAILJS_API_KEY`. Adding a form field means updating the EmailJS template params here too.
- Business copy that changes seasonally lives inline in JSX: delivery weeks, postcodes, fee and Vipps number in `src/config/delivery.js`; addresses in `App.jsx` and `AboutUs.jsx`.

## Assets / SEO
- Images and fonts in `public/assets/`, favicons in `public/favicons/`. Static SEO meta in `index.html`; `public/sitemap.xml` and `robots.txt`.

## Conventions
- Design tokens (colors, spacing, fonts, shadows, `--nav-height`) live in `src/index.css`; brand red is `--secondary-color`. Display font is Cinzel Decorative (`--logo-font`), body is Playfair (`--main-font`).
- `Button` takes `variant` (`primary` | `secondary` | `light` | `ghost`) and forwards all other props (`type`, `disabled`, `aria-*`).
- Delivery facts (postcodes, weeks, fee, Vipps number) live in `src/config/delivery.js` and feed both `Order.jsx` and `ContactForm`.
- Height surcharge applies at `>=` the limit on purpose (owner's rule); copy says "fra X m".
- Scope element selectors inside CSS modules under a class – bare `main`/`a` selectors leak site-wide.

## graphify

This project has a knowledge graph at graphify-out/ with god nodes, community structure, and cross-file relationships.

Rules:
- For codebase questions, first run `graphify query "<question>"` when graphify-out/graph.json exists. Use `graphify path "<A>" "<B>"` for relationships and `graphify explain "<concept>"` for focused concepts. These return a scoped subgraph, usually much smaller than GRAPH_REPORT.md or raw grep output.
- If graphify-out/wiki/index.md exists, use it for broad navigation instead of raw source browsing.
- Read graphify-out/GRAPH_REPORT.md only for broad architecture review or when query/path/explain do not surface enough context.
- After modifying code, run `graphify update .` to keep the graph current (AST-only, no API cost).
