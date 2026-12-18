# Totsa

A food ordering platform where you browse different cafes and restaurants, pick
dishes from any of them, and place an order — and each order shows up in that
restaurant's own dashboard.

Built with React, React Router, Framer Motion and Bootstrap. It has an
hero with a looping video background and a rotating food photo, 15 restaurants, food photos from Unsplash, scroll animations, a
**light / dark theme** (auto by time of day), **three languages (UZ / RU / EN)**,
a live clock, a demo **sign-in**, and a rich footer. Everything runs on
localStorage — no backend, free hosting.

> Food photos load from Unsplash, so run `npm run dev` or deploy to see them.
> If an image can't load, the card falls back to a gradient automatically.

## Features

- Multi-restaurant ordering: browse cafes, add to cart, checkout, orders route
  to each restaurant's kitchen panel
- Hero carousel + promo band with background images
- Light / dark mode (sun/moon toggle, defaults to day/night by the clock)
- Languages: Uzbek, Russian, English (switch in the navbar or footer)
- Demo sign-in (name + phone, kept in localStorage; pre-fills checkout)
- Menu dishes shown as real food photos; tapping one opens a detail popup with a hot/steaming effect
- Live clock, working SVG icons, animated sections
- Orders are stored in a clean shape, ready to forward to a Telegram bot later (needs a backend)

![screenshot](screenshot.png)

## What it does

**Customer side**
- browse restaurants (cuisine, rating, delivery time)
- open a menu, add items to the cart (quantities, multiple restaurants at once)
- checkout: delivery to an address or dine-in with a table number
- "My orders" page with live status

**Restaurant side (`Oshxona paneli`)**
- pick a restaurant and see the orders that came in for it
- move an order along: Yangi → Tayyorlanmoqda → Tayyor → Yakunlandi

When you order from several restaurants at once, the cart splits into one order
per restaurant, and each lands in the right dashboard.

## Run

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Structure

```
src/
  data/restaurants.js      # the restaurants + their menus
  context/CartContext.jsx  # cart state, saved to localStorage
  lib/                     # storage, price/status helpers
  components/Navbar.jsx
  pages/
    Home.jsx               # restaurant list
    Restaurant.jsx         # a menu
    Cart.jsx               # cart + checkout
    Orders.jsx             # customer orders
    Dashboard.jsx          # restaurant order board
```

## Next steps

- real backend (Supabase/Firebase) so orders sync across devices in real time
- restaurant login so each one only sees its own orders
- real dish photos instead of emoji
