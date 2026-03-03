# Food Truck Favorites

A React app that showcases a curated collection of food trucks, built with Vite.

## Features

- Displays a grid of food truck cards with name, cuisine type, description, rating, and price range
- Responsive layout: 1 column on mobile, 2 on tablet, 3 on desktop
- Striped awning header with scalloped edge decoration
- "View Menu" button on each card triggers an alert with the truck's name

## Project Structure

```
src/
├── components/
│   ├── AppHeader.jsx      # Striped awning + title/subtitle
│   ├── AppFooter.jsx      # Footer banner
│   ├── FoodTruckGrid.jsx  # Responsive card grid
│   └── FoodTruckCard.jsx  # Individual truck card
├── data/
│   └── foodTrucks.js      # Static list of 12 food trucks
├── App.jsx                # Root component
├── App.css                # All styles (utility classes + custom)
└── main.jsx               # Entry point
```

## Getting Started

```bash
npm install
npm run dev
```

Then open `http://localhost:5173` in your browser.

## Tech Stack

- React 18
- Vite
- Plain CSS (custom utility classes, no Tailwind)
