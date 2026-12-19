# ShopNest — E-Commerce Storefront

ShopNest is a polished, responsive React storefront completed for **Milestone Project 2: E-Commerce Storefront**. It uses the free [Fake Store API](https://fakestoreapi.com) for real product data and demonstrates reusable components, props, `useState`, `useEffect`, React Router, Context API, conditional rendering, and responsive plain CSS.

## Features

The app includes a product listing page with loading and error states, title search, category filtering, price sorting, quick category pills, animated product cards, product detail routes, add-to-bag actions, a live cart badge, quantity controls, remove actions, accurate totals, localStorage persistence, an empty-cart state, a friendly 404 page, and a persistent light/dark theme toggle. It is styled for mobile, tablet, and desktop breakpoints without a UI component library.

## Tech stack

React, React Router, Vite, Context API, plain CSS, and Fake Store API.

## Run in VS Code

Open the `shopnest` folder in VS Code, open a terminal, and run:

```bash
npm install
npm run dev
```

Then open the local URL printed by Vite, normally `http://localhost:3000`.

## Verification commands

```bash
npm run lint
npm run build
npm run preview
```

## Project structure

```text
shopnest/
├── public/manus-routes.json
├── src/
│   ├── api/storeApi.js
│   ├── components/
│   ├── context/CartContext.jsx
│   ├── pages/
│   ├── main.jsx
│   └── styles.css
├── architecture.md
├── requirements.md
├── index.html
├── package.json
└── vite.config.js
```

## GitHub

Create a repository on GitHub, then from this project folder run:

```bash
git init
git add .
git commit -m "Build ShopNest React storefront"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
git push -u origin main
```

Do not commit `node_modules`, `dist`, or environment files; they are excluded by `.gitignore`.

## AI usage note

AI assistance may be used to explain or review implementation details, but every component and interaction in this submission should be understood by the learner before demonstration.
