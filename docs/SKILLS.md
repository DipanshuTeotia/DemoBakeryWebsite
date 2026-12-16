# Crumb & Co. storefront playbook

## Start with a visitor task

Pick a concrete goal before changing a page. A first-time customer should be able to find an eggless cake, compare sizes and see the total before sharing contact details. A bakery owner should be able to demonstrate that journey on a phone with one hand.

- Put the product, a sensory description, price and unit in the first view. Give one action visual priority. Let people browse without opening a form.
- Make custom orders tangible through a preview and estimate. Keep the chosen details visible across steps. Show field-specific corrections and preserve valid input.
- Treat the enquiry basket as a shortlist. Keep the sample notice, fictional contact data and local confirmation screen. Never transmit leads or simulate a successful payment.
- Use genuine details when rebranding. Avoid invented popularity figures, scarcity timers and automatic sales dialogs.

## Compose the page

Use the palette and typography in DESIGN_SYSTEM.md. Repeat the arch sparingly. Keep the large signature image separate from its caption and give the cake room to move inside the frame. Preserve the dark navbar on all routes. A cached home page may still exist in the DOM during navigation.

Use a filled button for committing a choice, a text link for browsing and a pressed state for selected options. Keep keyboard focus visible. Provide explicit arrows alongside swiping. Use reduced motion and native page scrolling. Reserve space for media, and show loading feedback only during a real wait.

## Work in the repo

Read AGENTS.md and the installed Next guides first. Use npm, Next 16.5.2 App Router, React 19, TypeScript and Tailwind 4 with app/globals.css and app/studio.css. Keep route files thin. Await dynamic params inside a Suspense child so the route shell can render immediately.

- Reuse Photo, Card, Details, Modal, Options and useShop in components/Menu. Keep a single source for selection, price and saved items.
- Navbar measures the live wordmark. Animate the copy above the header, then reveal the original. Run once on a fresh home load. Verify click and keyboard skip, refresh and client navigation.
- Herosection owns swipe, pointer depth and the bite animation. Animate transforms and opacity. Stop the bite timer outside the viewport.
- Add a product to data/products.json with a unique kebab-case id, name, category, numeric rupee price, unit, eggless boolean and description. Preserve first-occurrence category order for numeric URLs and the first three cake records for the hero.
- Add a shot to IMAGE_REQUIREMENTS.md. Use only owner-approved assets in public/cake with matching WebP stems. Record provenance in ASSET_CREDITS.md. Keep the fallback until the file arrives.
- Rebrand data/shop.ts and the inventory together. Follow CLIENT_CUSTOMIZATION.md for the handover. Check long names, opening hours, structured data and all sample claims.

## Review before delivery

Run npm run lint, npx tsc --noEmit and npm run build. In development, enter a category from the header and open a product. Inspect the console and Next issue panel. Production compilation alone can miss navigation diagnostics.

At 360, 768 and 1440 px inspect the longest slide, persistent header, filters, empty results, dialog focus, basket persistence and invalid and valid enquiries. Record observed failures and repeat after fixes. Distinguish task completion from impressions and measured conversion.
