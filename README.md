# Provident Dental Equipments — Homepage (Next.js, static)

## Run cheyyan
```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static site -> out/ folder
```
Ithil ninnu kittunna `out/` folder Netlify, Cloudflare Pages, Vercel (Pro) alle cPanel-il evide venamenkilum upload cheyyam. Server venda.

## Edit cheyyendath
| Enthu | Evide |
|---|---|
| Phone, WhatsApp, email, address, FAQ, process text | `lib/site.ts` |
| Clinic planner prices (₹ lakh) | `lib/site.ts`, `PLANNER.base` / `PLANNER.extras` |
| Colours, fonts, spacing | `app/globals.css` (`:root`) |
| Sections order | `app/page.tsx` |

**Planner prices ippo rough placeholder aanu.** Client-umaayi samsaarichu real numbers vekkanam.

## Homepage structure
1. **SplitHero** (`components/SplitHero.tsx` + `SetupScene.tsx`): logo intro, then a chair-centred clinic setup. On scroll the picture splits into 8 pieces and each piece turns into a category.
2. **Story** (`components/Story.tsx`): scroll story, one category at a time, one product at a time (max 5 per category, set by `STORY_MAX`). Side rail jumps to a category.
3. **Catalog** (`components/Catalog.tsx`): every product with category filters and a WhatsApp "Ask price" link.
4. Installations (real photos), Clinic planner, Process, Service booking, FAQ + contact.

## Products
- All products: `lib/products.ts` (categories + products). Image for each product: `public/p/<id>.webp` (transparent cut-out).
- New product: add one line in `PRODUCTS` and drop its cut-out in `public/p/`, then run `python3 scripts/pimg.py` (or just update `lib/pimg.ts` with the image size). It appears in the catalogue automatically, and in the story if its category has fewer than 5.
- Each category's `hero` is the product shown on its split-hero tile.
- ‼ Product names and features were read from the supplied photos/posters. Confirm with the client.

## Run it
```
npm install
npm run dev      # http://localhost:3000
npm run build    # static site in out/ (upload to Netlify)
```
`public/img/room.webp` is an AI-generated empty clinic room (Gemini) used behind the hero setup.

## Images still needed from the client
- Clean photos of the intraoral camera (current one shows the supplier's "Alpha Premium" screen), the trolley and the Upcera scanner.
- Location names for the four installation photos (`components/Installations.tsx`).

## Tech
Next.js (static export) · GSAP ScrollTrigger · Lenis smooth scroll · Sora + Inter fonts (self-hosted). The intro plays once per browser (`localStorage`), has a Skip button and is skipped for reduced-motion users.
