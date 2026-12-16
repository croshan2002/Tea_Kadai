# Tea Kadai 

![Tea Kadai](public/images/tea-kadai.webp)

A one-page website for a street-side tea stall: tea, coffee and snacks, with the full menu and price list. Built with **Next.js** (App Router) and React.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start   # production
```

## Where things are

| File | What it does |
| --- | --- |
| `data/menu.js` | **All prices**: menu items, combos, ticker, shop phone/address/timings. Edit here and every section updates. |
| `app/page.js` | The page and all its sections |
| `app/layout.js` | Fonts (Poppins, Kalam, Noto Sans Tamil) and page title |
| `app/globals.css` | Design and animations |
| `components/Menu.js` | Menu cards with category tabs |
| `components/OrderForm.js` | Quick order: totals the bill and opens WhatsApp |
| `components/OpenStatus.js` | Live "Open now / Closed now" badge |
| `components/ScrollEffects.js` | Slide-in on scroll and count-up numbers |
| `components/Nav.js` | Top bar and mobile menu |
| `public/images/tea-kadai.webp` | Photo |

## Features

- Hero with rising steam, a self-drawing gold underline and a slow photo zoom
- Moving price ticker and an animated tea pour (kettle → glass)
- 30-item menu that you can filter by category, with Tamil names
- Chalkboard price list and combo offers
- Opening times with a live open/closed badge
- Every section slides in as you scroll; motion is reduced when the visitor asks for less motion

The phone number, address and reviews are placeholders. Replace them in `data/menu.js` and `app/page.js`.
