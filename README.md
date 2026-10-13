# Zentraa - gaming marketplace frontend

A React/Vite frontend prototype for browsing gaming-item listings, opening product and auction pages, and exploring seller and admin flows. The repository is **not a complete transaction platform**: several screens expect an API, while listing operations currently use a local mock service.

## What is implemented

- Routes for home, marketplace, listing details, auctions, account, checkout, and admin screens
- Responsive UI built with React and Tailwind CSS
- Authentication context that calls an external API and stores returned session data in browser storage
- Mock listing service used by `src/api/listingApi.js` for frontend-only exploration

Payments, live bidding, moderation, and secure authentication require a functioning backend and production security review. Do not treat the UI alone as evidence of completed transactions.

## Run locally

Requirements: Node.js 18+ and npm 9+.

```bash
npm ci
npm run dev
```

Open the local URL printed by Vite. The Axios client defaults to `http://localhost:5000/api`; set `VITE_API_URL` for another backend. Listing views can use mock data, but account and transaction flows need compatible API endpoints.

## Check the frontend

```bash
npm run build
npm run lint
npm run test:run
```

These are the scripts declared in `package.json`; their successful execution depends on the repository's current dependencies and tests. No live backend or payment system is included here.

## Main folders

| Path | Purpose |
| --- | --- |
| `src/pages/` | Page-level views and flows |
| `src/components/` | Reusable UI components |
| `src/context/` | Client-side application state |
| `src/api/` | API client and mock listing service |
| `src/styles/` | Global and component styles |

## Next engineering steps

Connect the routes to a documented backend contract, add integration tests around auth/checkout/auctions, and replace placeholder assets with project screenshots before presenting this as a deployed marketplace.
