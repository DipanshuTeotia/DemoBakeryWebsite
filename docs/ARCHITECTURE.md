# Storefront
Next App Router statically generates /, /menu, /menu/[id] (category index), /product/[id] (product slug), /about, /gallery, /offers, /faq, /custom, /contact, /wedding, /corporate and /enquiry. app/not-found.tsx handles missing routes.

app/layout.tsx owns metadata, Bakery JSON-LD and the persistent shop Provider. components/Menu.tsx owns catalog state, options, dialog and drawer controls. Only saved IDs and basket lines persist under crumb-store in localStorage. Form details stay in memory. components/Enquiry.tsx renders the five demo flows. Navbar measures its wordmark for the home intro. Herosection hosts the pointer-driven showcase and masked frame.

data/shop.ts exports branding, links and inventory from data/products.json. next.config.ts lists public/cake at startup. Restart after imports. app/studio.css extends globals.css. No checkout or live communications.
