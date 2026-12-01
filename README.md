# Banana Chips website (Nuxt 3 + Tailwind)

## Run it
```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

## Where to edit
| What | File |
| --- | --- |
| Contact info, social links, story, mission, reviews, currency, delivery fee, order endpoint | `data/site.ts` |
| Product names, descriptions, sizes, weights, prices | `data/products.ts` (set `sample: false` when real) |
| Photos | `assets/images/` (the import lines at the top of `data/products.ts`) |
| Colors and fonts | `tailwind.config.ts`, `assets/css/main.css`, `nuxt.config.ts` |

## Orders
There is no payment gateway: checkout is **cash on delivery**. Orders reach you only if you
set `orderEndpoint` in `data/site.ts` (any URL that accepts a JSON POST, for example a
Formspree form). Without it, the order is kept in the customer's browser and the
confirmation screen offers Copy / Email / Messenger buttons so they can send it to you.

## ## Current content
Classic, Cheese and Barbecue have sample size and price details that can be replaced.
The displayed flavor photos can be swapped for full-size photos in `assets/images/`.
