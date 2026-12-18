# Kali Kofi evergreen website

React + TypeScript + Vite implementation of the Ivory-led evergreen main page and Phoka & Misuku product/reorder page.

## Routes

- `/` — evergreen brand, origin and retail-size discovery.
- `/phoka-misuku` — product information and WhatsApp retail-order preparation.

The Christmas composition remains separate and is not changed by this implementation.

## Run

```sh
npm install
npm run dev
```

## Build

```sh
npm run build
```

The production build is written to `dist/`. The postbuild step creates `dist/phoka-misuku/index.html` so the product route can be opened directly on a static host.

Ordering prepares a WhatsApp message containing roast, grind, size, quantity and subtotal. It does not send a message, take payment or confirm availability, final total, or collection/delivery.
