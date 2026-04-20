# VoltShare Solar

VoltShare Solar is a multi-page front-end prototype for a peer-to-peer solar energy trading startup in Lebanon. The project uses shared mock data and `localStorage` to simulate users, listings, credits, transactions, donation flows, and dashboard analytics.

## Project structure

```text
VoltShare.v2/
|-- index.html
|-- about.html
|-- services.html
|-- marketplace.html
|-- sell-energy.html
|-- dashboard.html
|-- transactions.html
|-- contact.html
|-- auth.html
|-- styles.css
|-- app.js
`-- README.md
```

## Features

- Responsive multi-page marketing website
- Mock authentication with login and signup flows
- Shared credit-based marketplace logic using browser storage
- Buy energy, list energy, donate credits, and review transactions
- Dashboard with analytics charts and activity summaries
- Lebanon-focused contact section and service positioning

## Run locally

1. Open the project folder.
2. Start a static server in this directory.
3. Open `index.html` in your browser.

### Example with Python

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Demo credentials

- Email: `maya@voltshare.com`
- Password: `voltshare123`

## Mock backend notes

- App data is stored in `localStorage` under `voltshare-state-v1`.
- Refreshing the browser keeps your mock trades and account changes.
- Clearing browser storage resets the app to the seeded demo state.

## Deployment

This project can be deployed easily to static hosting providers such as Vercel, Netlify, GitHub Pages, or any standard web server.

## Future production upgrades

- Replace `localStorage` with a real API and database
- Add JWT-based authentication and protected routes
- Integrate real payment and settlement logic
- Connect charts and marketplace listings to live energy data
