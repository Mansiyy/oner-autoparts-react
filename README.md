# UrbanCart

UrbanCart is a React mini application based on the Shopy Figma UI kit. The project implements a small e-commerce catalog with authentication, product filtering, favorites, cart, checkout and weather API data.

Figma layout:
https://www.figma.com/design/DBXNnqiArLV3LgJba9Tzdc/Shopy---Free-UI-Kit--Community---Copy---Copy-?node-id=2607-56&t=8Ex6haV0AZqNQTbo-1

## Run locally

```bash
npm install
npm run dev
```

Open:

```text
http://127.0.0.1:5173
```

## Demo login

```text
Email: student@mail.com
Password: 123456
```

The login form also accepts any valid email and any password with at least 4 characters.

## Main features

- 8 logical screens: Login, Catalog, Search, Product Details, Favorites, Cart, Checkout, Profile.
- Products are rendered from an array with `.map()`.
- Search and category filtering use `.filter()`.
- Cart totals use `.reduce()`.
- Product lookup uses `.find()`.
- Favorite state uses `.some()`.
- Sorting uses `.sort()`.
- State is managed through `useState`, `useEffect`, `useMemo`, `useCallback` and `useContext`.
- Authentication is stored in `localStorage`.
- Cart, favorites, recent searches and orders are also persisted in `localStorage`.
- Weather is loaded with `fetch()` from Open-Meteo. If the request fails, the app shows fallback weather data.
- Product cards use real local photos from Pexels, not generated SVG illustrations.
- The project intentionally uses topics from lessons 1-6: HTML/CSS, JS objects/functions/arrays, conditions, try/catch, destructuring, modules, a class, promises, async/await, API and Git.

## Report

The project report for defense is here:

```text
REPORT.md
```

Photo credits are here:

```text
PHOTO_SOURCES.md
```

## Git commands

If this folder is not a git repository yet:

```bash
git init
git add .
git commit -m "Create UrbanCart React app"
```

Then create a repository on GitHub and push:

```bash
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/urbancart.git
git push -u origin main
```
